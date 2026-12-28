import { Suspense } from "react";
import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { Palette, Search } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { chooseAccountType } from "@/features/auth/actions";
import {
  ApprovedDashboard,
  AwaitingApproval,
  ChangesRequested,
} from "@/features/creatives/components/creative-dashboard";
import { getCreativeProfile } from "@/features/creatives/queries";
import { UnreadBanner } from "@/features/notifications/components/unread-banner";
import { getCurrentUser } from "@/lib/auth";

export const metadata: Metadata = { title: "Dashboard" };

function ClientDashboard() {
  return (
    <div className="grid gap-4 md:grid-cols-2">
      <section className="bg-card flex min-h-56 flex-col rounded-[1.75rem] border p-6">
        <div className="flex items-center justify-between">
          <span className="bg-pop-blue flex size-11 items-center justify-center rounded-2xl text-white">
            <Search className="size-5" aria-hidden />
          </span>
          <span className="text-muted-foreground rounded-full border px-2.5 py-1 text-xs">Coming soon</span>
        </div>
        <h2 className="mt-auto pt-8 text-xl font-semibold tracking-tight">Find a creative</h2>
        <p className="text-muted-foreground mt-1 text-sm">
          We&apos;re approving our first creatives now. You&apos;ll be able to browse them here.
        </p>
      </section>
      <section className="bg-card flex min-h-56 flex-col rounded-[1.75rem] border p-6">
        <span className="bg-brand text-brand-foreground flex size-11 items-center justify-center rounded-2xl">
          <Palette className="size-5" aria-hidden />
        </span>
        <h2 className="mt-auto pt-8 text-xl font-semibold tracking-tight">Are you a creative too?</h2>
        <form action={chooseAccountType} className="mt-3">
          <Button type="submit" name="accountType" value="creative" variant="outline">
            Set up a creative profile
          </Button>
        </form>
      </section>
    </div>
  );
}

async function DashboardContent() {
  const user = await getCurrentUser();
  if (!user) redirect("/sign-in?next=/dashboard");
  if (!user.accountType) redirect("/onboarding");

  const profile = user.accountType === "creative" ? await getCreativeProfile(user.id) : null;
  if (user.accountType === "creative" && !profile) redirect("/onboarding");

  return (
    <div className="grid gap-8">
      <div>
        <p className="eyebrow text-muted-foreground">Your dashboard</p>
        <h1 className="text-display mt-3 text-5xl break-words sm:text-6xl">Hello, {user.displayName.split(" ")[0]}.</h1>
      </div>
      {/* The request itself is shown in full below, so it doesn't need a banner. */}
      {profile?.status !== "changes_requested" && <UnreadBanner />}
      {!profile && <ClientDashboard />}
      {profile?.status === "pending" && <AwaitingApproval profile={profile} />}
      {profile?.status === "changes_requested" && <ChangesRequested note={profile.review_note} />}
      {profile?.status === "approved" && <ApprovedDashboard user={user} profile={profile} />}
    </div>
  );
}

export default function DashboardPage() {
  return (
    <Suspense
      fallback={
        <div className="grid gap-8">
          <Skeleton className="h-24 w-80 max-w-full rounded-2xl" />
          <Skeleton className="h-64 rounded-[1.75rem]" />
        </div>
      }
    >
      <DashboardContent />
    </Suspense>
  );
}
