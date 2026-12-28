import "server-only";
import { sendEmail } from "@/lib/email";
import { publicEnv } from "@/lib/env";
import { createAdminClient } from "@/lib/supabase/admin";
import { buildEmail, type EmailEvent } from "./emails";

// Email addresses live in Supabase Auth, which only the admin client can read.
// Call these after the action has checked who the user is and what they may do.

export async function emailUser(userId: string, event: EmailEvent) {
  const { data, error } = await createAdminClient().auth.admin.getUserById(userId);
  if (error || !data.user.email) {
    console.error("Couldn't find an email address for a notification");
    return;
  }
  await sendEmail(data.user.email, buildEmail(event, publicEnv.NEXT_PUBLIC_SITE_URL));
}

export async function emailAdmins(event: EmailEvent) {
  const { data, error } = await createAdminClient().from("profiles").select("id").eq("is_admin", true).limit(10);
  if (error) {
    console.error("Couldn't find admins to email");
    return;
  }
  await Promise.all(data.map(({ id }) => emailUser(id, event)));
}
