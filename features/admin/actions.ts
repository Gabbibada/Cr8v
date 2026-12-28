"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { z } from "zod";
import type { FormState } from "@/features/creatives/actions";
import { PHOTO_BUCKET } from "@/features/creatives/photos";
import { getCurrentUser } from "@/lib/auth";
import { cleanEmail } from "@/lib/email-address";
import { createAdminClient } from "@/lib/supabase/admin";
import { createClient } from "@/lib/supabase/server";
import { getUser } from "./queries";

const TRY_AGAIN = "Something went wrong. Please try again.";
const NOT_ALLOWED = "Only admins can manage users.";

async function isAdmin() {
  return Boolean((await getCurrentUser())?.isAdmin);
}

function refresh() {
  revalidatePath("/admin", "layout");
  revalidatePath("/creatives", "layout");
}

const suspendSchema = z.object({ userId: z.uuid(), suspend: z.enum(["true", "false"]) });

export async function setSuspended(_prev: FormState, formData: FormData): Promise<FormState> {
  if (!(await isAdmin())) return { error: NOT_ALLOWED };
  const parsed = suspendSchema.safeParse(Object.fromEntries(formData));
  if (!parsed.success) return { error: TRY_AGAIN };
  const { userId } = parsed.data;
  const suspend = parsed.data.suspend === "true";

  // Hides them and cuts off access now. The database refuses admins' accounts.
  const supabase = await createClient();
  const { error } = await supabase.rpc("set_user_suspended", { p_user_id: userId, p_suspended: suspend });
  if (error) return { error: error.code === "P0001" ? "This account can't be suspended." : TRY_AGAIN };

  // Stops them signing in again. A hundred years, as Supabase has no "for good".
  const { error: banError } = await createAdminClient().auth.admin.updateUserById(userId, {
    ban_duration: suspend ? "876000h" : "none",
  });
  if (banError) {
    console.error("Couldn't change sign-in for a user", banError.code ?? banError.status);
    await supabase.rpc("set_user_suspended", { p_user_id: userId, p_suspended: !suspend });
    refresh();
    return { error: TRY_AGAIN };
  }

  refresh();
  return { saved: true };
}

const deleteSchema = z.object({
  userId: z.uuid(),
  confirmEmail: z.string().transform((value) => cleanEmail(value).toLowerCase()),
});

export async function deleteUser(_prev: FormState, formData: FormData): Promise<FormState> {
  if (!(await isAdmin())) return { error: NOT_ALLOWED };
  const parsed = deleteSchema.safeParse(Object.fromEntries(formData));
  if (!parsed.success) return { error: TRY_AGAIN };
  const { userId, confirmEmail } = parsed.data;

  const user = await getUser(userId);
  if (!user) return { error: "This account has already been deleted." };
  if (user.is_admin) return { error: "Admin accounts can't be deleted here." };
  if (confirmEmail !== user.email.toLowerCase()) {
    return { fieldErrors: { confirmEmail: "Type their email address exactly to confirm" } };
  }

  // Photos first: once the account has gone, nothing points to them any more.
  const admin = createAdminClient();
  const bucket = admin.storage.from(PHOTO_BUCKET);
  const { data: files, error: listError } = await bucket.list(userId);
  if (listError) return { error: TRY_AGAIN };
  if (files.length > 0) {
    const { error } = await bucket.remove(files.map((file) => `${userId}/${file.name}`));
    if (error) return { error: TRY_AGAIN };
  }

  // Everything else about them is deleted with the account.
  const { error } = await admin.auth.admin.deleteUser(userId);
  if (error) {
    console.error("Couldn't delete a user", error.code ?? error.status);
    return { error: TRY_AGAIN };
  }

  refresh();
  redirect("/admin/users");
}
