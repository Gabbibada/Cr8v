import { z } from "zod";

export const signInSchema = z.object({
  email: z.email("Enter a valid email address"),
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
  email: z.email("Enter a valid email address"),
  password: newPassword,
});

export const resetRequestSchema = z.object({ email: z.email("Enter a valid email address") });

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
