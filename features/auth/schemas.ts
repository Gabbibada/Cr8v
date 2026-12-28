import { z } from "zod";
import { legal } from "@/lib/config/legal";
import { emailSchema } from "@/lib/email-address";

export const signInSchema = z.object({
  email: emailSchema,
  password: z.string().min(1, "Enter your password"),
});

export const accountTypeSchema = z.enum(["creative", "client"], "Choose how you'll use the site");

const newPassword = z
  .string()
  .min(8, "Use at least 8 characters")
  .regex(/[a-zA-Z]/, "Include at least one letter")
  .regex(/[0-9]/, "Include at least one number");

export const signUpSchema = z.object({
  accountType: accountTypeSchema,
  displayName: z.string().trim().min(1, "Enter your name").max(80, "Name must be 80 characters or fewer"),
  email: emailSchema,
  password: newPassword,
  agree: z.literal("on", `Confirm you're ${legal.minimumAge} or over and agree to the Terms`),
});

export const resetRequestSchema = z.object({ email: emailSchema });

export const resetPasswordSchema = z.object({
  tokenHash: z.string().min(1).max(200),
  password: newPassword,
});

// Only allow redirects to paths on this site, never to another origin.
export function safeNextPath(next: unknown, fallback = "/dashboard"): string {
  if (typeof next !== "string" || !next.startsWith("/") || next.startsWith("//") || next.includes("\\")) {
    return fallback;
  }
  return next;
}
