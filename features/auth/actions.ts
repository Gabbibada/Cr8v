"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { getCurrentUser } from "@/lib/auth";
import { publicEnv } from "@/lib/env";
import { legal } from "@/lib/config/legal";
import { createClient } from "@/lib/supabase/server";
import {
  accountTypeSchema,
  resetPasswordSchema,
  resetRequestSchema,
  safeNextPath,
  signInSchema,
  signUpSchema,
} from "./schemas";

export type AuthFormState = {
  error?: string;
  fieldErrors?: Partial<Record<"accountType" | "displayName" | "email" | "password" | "agree", string>>;
  message?: string;
  // Echoed back so the form keeps what was typed. Never includes the password.
  values?: { accountType?: string; displayName?: string; email?: string; agree?: boolean };
};

function keptValues(formData: FormData): AuthFormState["values"] {
  return {
    accountType: String(formData.get("accountType") ?? ""),
    displayName: String(formData.get("displayName") ?? ""),
    email: String(formData.get("email") ?? ""),
    agree: formData.get("agree") === "on",
  };
}

function firstErrors(issues: { path: PropertyKey[]; message: string }[]) {
  const fieldErrors: AuthFormState["fieldErrors"] = {};
  for (const issue of issues) {
    const key = issue.path[0] as keyof NonNullable<AuthFormState["fieldErrors"]>;
    fieldErrors[key] ??= issue.message;
  }
  return fieldErrors;
}

function emailRedirectTo(next: string) {
  return `${publicEnv.NEXT_PUBLIC_SITE_URL}/auth/callback?flow=email&next=${encodeURIComponent(next)}`;
}

export async function signIn(_prev: AuthFormState, formData: FormData): Promise<AuthFormState> {
  const values = keptValues(formData);
  const parsed = signInSchema.safeParse(Object.fromEntries(formData));
  if (!parsed.success) return { fieldErrors: firstErrors(parsed.error.issues), values };

  const supabase = await createClient();
  const { error } = await supabase.auth.signInWithPassword(parsed.data);
  // Only returned when the password is right, so it doesn't reveal who has an account.
  if (error?.code === "email_not_confirmed") {
    const { email } = parsed.data;
    const { error: resendError } = await supabase.auth.resend({
      type: "signup",
      email,
      options: { emailRedirectTo: emailRedirectTo(safeNextPath(formData.get("next"))) },
    });
    if (resendError) {
      return {
        error: "Your email isn't confirmed yet. Use the link we sent you, or try again later for a new one.",
        values,
      };
    }
    return { message: `Your email isn't confirmed yet, so we've sent a new link to ${email}. Use the latest one.` };
  }
  if (error?.code === "user_banned") return { error: "This account is suspended.", values };
  if (error) {
    return { error: "That email and password don't match. Check them and try again.", values };
  }

  redirect(safeNextPath(formData.get("next")));
}

export async function signUp(_prev: AuthFormState, formData: FormData): Promise<AuthFormState> {
  const values = keptValues(formData);
  const parsed = signUpSchema.safeParse(Object.fromEntries(formData));
  if (!parsed.success) return { fieldErrors: firstErrors(parsed.error.issues), values };

  const { accountType, displayName, email, password } = parsed.data;
  const next = safeNextPath(formData.get("next"));
  const supabase = await createClient();
  const { data, error } = await supabase.auth.signUp({
    email,
    password,
    options: {
      // The account's creation date says when they agreed.
      data: { display_name: displayName, account_type: accountType, terms_version: legal.version },
      emailRedirectTo: emailRedirectTo(next),
    },
  });

  if (error) {
    return {
      error: error.code === "user_already_exists" ? "An account with this email already exists." : error.message,
      values,
    };
  }

  // With email confirmation on, there's no session until the link is clicked.
  if (!data.session) {
    return { message: `We've sent a link to ${email}. Click it to finish setting up your account.` };
  }

  redirect(next);
}

export async function requestPasswordReset(_prev: AuthFormState, formData: FormData): Promise<AuthFormState> {
  const values = keptValues(formData);
  const parsed = resetRequestSchema.safeParse({ email: formData.get("email") });
  if (!parsed.success) return { fieldErrors: firstErrors(parsed.error.issues), values };

  const { email } = parsed.data;
  const supabase = await createClient();
  const { error } = await supabase.auth.resetPasswordForEmail(email);
  // The per-address limit only applies to real accounts, so showing it would reveal who has one.
  if (error && error.code !== "over_email_send_rate_limit") {
    console.error("Password reset request failed", error.code ?? error.status);
    return { error: "We couldn't send a link just now. Please try again in a few minutes.", values };
  }

  return { message: `If there's an account for ${email}, we've sent it a link to choose a new password.` };
}

export type ResetPasswordState = { error?: string; linkFailed?: boolean; done?: boolean };

export async function resetPassword(_prev: ResetPasswordState, formData: FormData): Promise<ResetPasswordState> {
  const parsed = resetPasswordSchema.safeParse({
    tokenHash: formData.get("tokenHash"),
    password: formData.get("password"),
  });
  if (!parsed.success) {
    const issue = parsed.error.issues[0];
    return issue.path[0] === "tokenHash" ? { linkFailed: true } : { error: issue.message };
  }

  // The link is only used up here, not when the page opens, so email scanners can't spend it.
  const supabase = await createClient();
  const { error: linkError } = await supabase.auth.verifyOtp({
    type: "recovery",
    token_hash: parsed.data.tokenHash,
  });
  if (linkError) return { linkFailed: true };

  const { error } = await supabase.auth.updateUser({ password: parsed.data.password });
  // Choosing the current password again is fine: they know it now.
  if (error && error.code !== "same_password") {
    console.error("Password reset failed", error.code ?? error.status);
    await supabase.auth.signOut({ scope: "local" });
    return { linkFailed: true };
  }
  // Anyone else signed in with the old password loses access.
  await supabase.auth.signOut({ scope: "others" });

  revalidatePath("/", "layout");
  return { done: true };
}

// For people who haven't chosen yet (OAuth, older accounts) or picked the wrong one.
export async function chooseAccountType(formData: FormData) {
  const user = await getCurrentUser();
  if (!user) redirect("/sign-in?next=/onboarding");

  const accountType = accountTypeSchema.parse(formData.get("accountType"));
  const supabase = await createClient();
  const { error } = await supabase.from("profiles").update({ account_type: accountType }).eq("id", user.id);
  if (error) throw new Error("Couldn't save the account type", { cause: error });

  revalidatePath("/", "layout");
  redirect(accountType === "creative" ? "/onboarding" : "/dashboard");
}

export async function signInWithGoogle(formData: FormData) {
  const next = safeNextPath(formData.get("next"));
  const supabase = await createClient();
  const { data, error } = await supabase.auth.signInWithOAuth({
    provider: "google",
    options: { redirectTo: `${publicEnv.NEXT_PUBLIC_SITE_URL}/auth/callback?next=${encodeURIComponent(next)}` },
  });

  if (error || !data.url) redirect("/sign-in?error=oauth");
  redirect(data.url);
}

export async function signOut() {
  const supabase = await createClient();
  await supabase.auth.signOut();
  redirect("/");
}
