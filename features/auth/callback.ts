import { safeNextPath } from "./schemas";

// Where to send someone when an auth link couldn't sign them in.
//
// Confirmation links only create a session in the browser that signed up, but
// people often open them from an email app or another device. Supabase confirms
// the email before it issues a code, so a failed exchange still means the
// address is confirmed: they just need to sign in.
export function failedCallbackPath(params: URLSearchParams): string {
  const target = new URLSearchParams();
  if (params.get("flow") === "email") {
    if (params.get("code")) target.set("notice", "confirmed");
    else target.set("error", "expired");
  } else {
    target.set("error", "link");
  }

  const next = safeNextPath(params.get("next"));
  if (next !== "/dashboard") target.set("next", next);
  return `/sign-in?${target}`;
}
