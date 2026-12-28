import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function CreativeNotFound() {
  return (
    <div className="grid justify-items-start gap-4 px-4 py-20 sm:px-6 lg:px-10">
      <h1 className="text-display text-4xl sm:text-6xl">We can&apos;t find that creative.</h1>
      <p className="text-muted-foreground">Their profile may have been taken down or be waiting for approval.</p>
      <Button asChild>
        <Link href="/creatives">Browse creatives</Link>
      </Button>
    </div>
  );
}
