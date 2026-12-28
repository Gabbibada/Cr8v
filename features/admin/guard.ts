import "server-only";
import { redirect } from "next/navigation";
import { getCurrentUser } from "@/lib/auth";

/** For admin pages: sends everyone else away. Call it inside <Suspense>, in every page. */
export async function requireAdmin(path: string) {
  const user = await getCurrentUser();
  if (!user) redirect(`/sign-in?next=${encodeURIComponent(path)}`);
  if (!user.isAdmin) redirect("/dashboard");
  return user;
}
