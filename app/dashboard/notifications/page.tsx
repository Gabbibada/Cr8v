import { Suspense } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { markRead } from "@/features/notifications/actions";
import { getNotifications } from "@/features/notifications/queries";
import { getCurrentUser } from "@/lib/auth";
import { cn } from "cn";

export const metadata: Metadata = { title: "Notifications" };

const dateFormat = new Intl.DateTimeFormat("en-GB", {
  day: "numeric",
  month: "short",
  hour: "2-digit",
  minute: "2-digit",
  timeZone: "Europe/London",
});

async function NotificationList() {
  const user = await getCurrentUser();
  if (!user) redirect("/sign-in?next=/dashboard/notifications");
  const notifications = await getNotifications();

  if (notifications.length === 0)
    return <p className="text-muted-foreground">Nothing yet. We&apos;ll tell you here.</p>;

  return (
    <div className="grid gap-4">
      {notifications.some((n) => !n.read_at) && (
        <form action={markRead}>
          <Button type="submit" variant="outline">
            Mark all as read
          </Button>
        </form>
      )}
      <ul className="grid gap-3">
        {notifications.map(({ id, title, body, href, read_at, created_at }) => (
          <li key={id} className={cn("bg-card rounded-2xl border p-5", !read_at && "border-brand")}>
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <h2 className="font-semibold">
                {title}
                {!read_at && <span className="sr-only"> (unread)</span>}
              </h2>
              <time dateTime={created_at} className="text-muted-foreground text-xs">
                {dateFormat.format(new Date(created_at))}
              </time>
            </div>
            <p className="text-muted-foreground mt-1 text-sm">{body}</p>
            {href && (
              <Link href={href} className="mt-3 inline-block text-sm font-medium underline underline-offset-4">
                Open
              </Link>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default function NotificationsPage() {
  return (
    <div className="mx-auto grid max-w-2xl gap-8">
      <h1 className="text-display text-4xl sm:text-5xl">Notifications</h1>
      <Suspense fallback={<Skeleton className="h-40 rounded-2xl" />}>
        <NotificationList />
      </Suspense>
    </div>
  );
}
