import Link from "next/link";
import { Bell } from "lucide-react";
import { Button } from "@/components/ui/button";
import { getNotifications } from "../queries";

// Reads the session — render inside <Suspense>.
export async function NotificationBell() {
  const unread = (await getNotifications()).filter((n) => !n.read_at).length;

  return (
    <Button variant="ghost" size="icon" className="relative" asChild>
      <Link href="/dashboard/notifications" aria-label={unread ? `Notifications, ${unread} unread` : "Notifications"}>
        <Bell />
        {unread > 0 && (
          <span
            aria-hidden
            className="bg-brand text-brand-foreground absolute -top-0.5 -right-0.5 flex h-4 min-w-4 items-center justify-center rounded-full px-1 text-[0.65rem] font-semibold"
          >
            {unread > 9 ? "9+" : unread}
          </span>
        )}
      </Link>
    </Button>
  );
}
