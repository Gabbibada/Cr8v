import "server-only";
import { serverEnv } from "@/lib/env.server";

export type Email = { subject: string; html: string; text: string };

/**
 * Sends one email through Resend. Never throws: an email is an extra on top of
 * the in-app notification, so a failure must not undo what the person just did.
 */
export async function sendEmail(to: string, { subject, html, text }: Email): Promise<boolean> {
  const { RESEND_API_KEY, EMAIL_FROM } = serverEnv;
  if (!RESEND_API_KEY || !EMAIL_FROM) return false;

  try {
    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${RESEND_API_KEY}`, "Content-Type": "application/json" },
      body: JSON.stringify({ from: EMAIL_FROM, to: [to], subject, html, text }),
      signal: AbortSignal.timeout(10_000),
    });
    // Logs leave out the address, which is personal data.
    if (!response.ok) console.error(`Email "${subject}" failed with status ${response.status}`);
    return response.ok;
  } catch (error) {
    console.error(`Email "${subject}" failed`, error instanceof Error ? error.name : "");
    return false;
  }
}
