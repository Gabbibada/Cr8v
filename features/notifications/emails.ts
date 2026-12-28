import { brand } from "@/lib/config/brand";

export type EmailEvent = { type: "approved" } | { type: "changes"; note: string } | { type: "submitted"; name: string };

function escapeHtml(text: string) {
  return text.replace(
    /[&<>"']/g,
    (char) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[char]!,
  );
}

function content(event: EmailEvent) {
  switch (event.type) {
    case "approved":
      return {
        subject: `Your ${brand.name} account is approved`,
        heading: "You're in.",
        body: "Your profile is approved and people can now find you. Add photos of your work, a link to your videos and your contact details to finish it.",
        button: "Complete your profile",
        path: "/dashboard",
      };
    case "changes":
      return {
        subject: `Your ${brand.name} profile needs a small change`,
        heading: "Your profile needs a small change.",
        body: "Update it and send it back, and we'll look again. Here's what to change:",
        quote: event.note,
        button: "Update your profile",
        path: "/onboarding",
      };
    case "submitted":
      return {
        // The name stays out of the subject, as it's whatever someone typed at sign-up.
        subject: "A creative is waiting for approval",
        heading: "New creative to review.",
        body: "This creative has sent their profile for approval:",
        quote: event.name,
        button: "Review profiles",
        path: "/admin",
      };
  }
}

/** Builds the email for an event, as HTML and plain text. */
export function buildEmail(event: EmailEvent, siteUrl: string) {
  const { subject, heading, body, quote, button, path } = { quote: undefined, ...content(event) };
  const url = new URL(path, siteUrl).toString();
  const footer = `You're getting this because you have a ${brand.name} account.`;

  // Inline styles only: many email apps ignore stylesheets.
  const html = `<!doctype html>
<html lang="en-GB">
<body style="margin:0;background:#f6f5f3;padding:32px 16px;font-family:-apple-system,'Segoe UI',Helvetica,Arial,sans-serif;color:#111214">
<div style="max-width:480px;margin:0 auto;background:#ffffff;border-radius:24px;padding:32px">
<p style="margin:0 0 24px;font-size:18px;font-weight:700">${brand.name}</p>
<h1 style="margin:0 0 12px;font-size:26px;line-height:1.2">${escapeHtml(heading)}</h1>
<p style="margin:0 0 20px;font-size:16px;line-height:1.5">${escapeHtml(body)}</p>
${quote ? `<p style="margin:0 0 20px;padding:16px;background:#f0efec;border-radius:16px;font-size:15px;line-height:1.5;white-space:pre-line">${escapeHtml(quote)}</p>` : ""}
<a href="${escapeHtml(url)}" style="display:inline-block;background:#111214;color:#ffffff;text-decoration:none;font-weight:600;font-size:16px;padding:14px 24px;border-radius:999px">${escapeHtml(button)}</a>
<p style="margin:28px 0 0;font-size:13px;line-height:1.5;color:#66676b">${escapeHtml(footer)}</p>
</div>
</body>
</html>`;

  const text = [heading, body, quote, `${button}: ${url}`, footer].filter(Boolean).join("\n\n");
  return { subject, html, text };
}
