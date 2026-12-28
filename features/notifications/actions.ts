"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { z } from "zod";
import { getCurrentUser } from "@/lib/auth";
import { createClient } from "@/lib/supabase/server";

// Marks one notification as read, or all of them when no id is sent.
export async function markRead(formData: FormData) {
  const user = await getCurrentUser();
  if (!user) redirect("/sign-in");

  const id = z.uuid().nullable().parse(formData.get("id"));
  const supabase = await createClient();
  let query = supabase
    .from("notifications")
    .update({ read_at: new Date().toISOString() })
    .eq("user_id", user.id)
    .is("read_at", null);
  if (id) query = query.eq("id", id);
  const { error } = await query;
  if (error) throw new Error("Couldn't update notifications", { cause: error });

  revalidatePath("/", "layout");
}
