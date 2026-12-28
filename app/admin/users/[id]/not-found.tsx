import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function UserNotFound() {
  return (
    <div className="grid justify-items-start gap-4">
      <h1 className="text-display text-4xl">We can&apos;t find that user.</h1>
      <p className="text-muted-foreground">Their account may have been deleted.</p>
      <Button asChild>
        <Link href="/admin/users">All users</Link>
      </Button>
    </div>
  );
}
