"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { after } from "next/server";
import { z } from "zod";
import { emailAdmins, emailUser } from "@/features/notifications/send";
import { getCurrentUser } from "@/lib/auth";
import { createClient } from "@/lib/supabase/server";
import { contactSchema, creativeProfileSchema, videoSchema } from "./schemas";

export type FormState = { error?: string; fieldErrors?: Record<string, string>; saved?: boolean };

const TRY_AGAIN = "Something went wrong. Please try again.";

function firstErrors(error: z.ZodError): FormState {
  const fieldErrors: Record<string, string> = {};
  for (const issue of error.issues) fieldErrors[String(issue.path[0])] ??= issue.message;
  return { fieldErrors };
}

async function requireUser() {
  const user = await getCurrentUser();
  if (!user) redirect("/sign-in");
  return user;
}

export async function submitCreativeProfile(_prev: FormState, formData: FormData): Promise<FormState> {
  const user = await requireUser();
  const parsed = creativeProfileSchema.safeParse({
    about: formData.get("about"),
    services: [...formData.getAll("services"), formData.get("otherService")].filter(Boolean),
    location: formData.get("location"),
  });
  if (!parsed.success) return firstErrors(parsed.error);

  const supabase = await createClient();
  const { error } = await supabase.rpc("submit_creative_profile", {
    p_about: parsed.data.about,
    p_services: parsed.data.services,
    p_location: parsed.data.location,
  });
  // P0001 means it's already been submitted, so the dashboard is the right place anyway.
  if (error && error.code !== "P0001") return { error: TRY_AGAIN };
  if (!error) after(() => emailAdmins({ type: "submitted", name: user.displayName }));

  revalidatePath("/dashboard");
  redirect("/dashboard");
}

export async function saveVideoLink(_prev: FormState, formData: FormData): Promise<FormState> {
  const user = await requireUser();
  const parsed = videoSchema.safeParse({ videoUrl: formData.get("videoUrl") });
  if (!parsed.success) return firstErrors(parsed.error);

  const supabase = await createClient();
  const { data, error } = await supabase
    .from("creative_profiles")
    .update({ video_url: parsed.data.videoUrl })
    .eq("user_id", user.id)
    .select("user_id");
  if (error || data.length === 0) return { error: TRY_AGAIN };

  revalidatePath("/dashboard");
  return { saved: true };
}

export async function saveContactDetails(_prev: FormState, formData: FormData): Promise<FormState> {
  const user = await requireUser();
  const parsed = contactSchema.safeParse({
    phone: formData.get("phone"),
    email: formData.get("email"),
    website: formData.get("website"),
  });
  if (!parsed.success) return firstErrors(parsed.error);

  const supabase = await createClient();
  const { error } = await supabase.from("creative_contacts").upsert({ user_id: user.id, ...parsed.data });
  if (error) return { error: TRY_AGAIN };

  revalidatePath("/dashboard");
  return { saved: true };
}

const reviewSchema = z.object({
  userId: z.uuid(),
  decision: z.enum(["approve", "changes"]),
  note: z.string().trim().max(500, "Keep it to 500 characters or fewer"),
});

export async function reviewCreative(_prev: FormState, formData: FormData): Promise<FormState> {
  const user = await requireUser();
  if (!user.isAdmin) return { error: "Only admins can review profiles." };

  const parsed = reviewSchema.safeParse({
    userId: formData.get("userId"),
    decision: formData.get("decision"),
    note: formData.get("note") ?? "",
  });
  if (!parsed.success) return firstErrors(parsed.error);
  const { userId, decision, note } = parsed.data;
  if (decision === "changes" && !note) return { fieldErrors: { note: "Say what needs to change" } };

  const supabase = await createClient();
  const { error } = await supabase.rpc("review_creative_profile", {
    p_user_id: userId,
    p_approve: decision === "approve",
    p_note: note,
  });
  if (error) {
    return { error: error.code === "P0001" ? "This profile has already been reviewed. Refresh the page." : TRY_AGAIN };
  }

  after(() => emailUser(userId, decision === "approve" ? { type: "approved" } : { type: "changes", note }));

  revalidatePath("/admin", "layout");
  revalidatePath("/creatives", "layout");
  return { saved: true };
}
