import { X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { markRead } from "../actions";
import { getNotifications } from "../queries";

/** The newest unread notification, shown at the top of the dashboard until it's dismissed. */
export async function UnreadBanner() {
  const latest = (await getNotifications()).find((n) => !n.read_at);
  if (!latest) return null;

  return (
    <div
      role="status"
      className="bg-pop-lime text-pop-ink flex items-start justify-between gap-4 rounded-[1.75rem] p-6"
    >
      <div>
        <p className="text-xl font-semibold tracking-tight">{latest.title}</p>
        <p className="mt-1 text-sm">{latest.body}</p>
      </div>
      <form action={markRead}>
        <input type="hidden" name="id" value={latest.id} />
        <Button type="submit" variant="ghost" size="icon" aria-label="Dismiss" className="hover:bg-black/10">
          <X />
        </Button>
      </form>
    </div>
  );
}
