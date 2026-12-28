import { Suspense } from "react";
import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { Skeleton } from "@/components/ui/skeleton";
import { PhotoGrid } from "@/features/creatives/components/photo-grid";
import { ProfileSummary } from "@/features/creatives/components/profile-summary";
import { ReviewForm } from "@/features/creatives/components/review-form";
import { getPendingCreatives } from "@/features/creatives/queries";
import { getCurrentUser } from "@/lib/auth";

export const metadata: Metadata = { title: "Approvals", robots: { index: false } };

const dateFormat = new Intl.DateTimeFormat("en-GB", { day: "numeric", month: "long", timeZone: "Europe/London" });

async function PendingCreatives() {
  const user = await getCurrentUser();
  if (!user) redirect("/sign-in?next=/admin");
  if (!user.isAdmin) redirect("/dashboard");

  const pending = await getPendingCreatives();
  if (pending.length === 0) return <p className="text-muted-foreground">Nobody is waiting for approval.</p>;

  return (
    <ul className="grid gap-4">
      {pending.map(({ user_id, about, services, location, video_url, photos, submitted_at, profile }) => (
        <li key={user_id} className="bg-card grid gap-5 rounded-[1.75rem] border p-6 sm:p-8">
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <h2 className="text-xl font-semibold tracking-tight break-words">{profile.display_name}</h2>
            <p className="text-muted-foreground text-sm">Sent {dateFormat.format(new Date(submitted_at))}</p>
          </div>
          <ProfileSummary about={about} services={services} location={location} />
          {video_url && (
            <a
              href={video_url}
              target="_blank"
              rel="noopener noreferrer"
              className="w-fit text-sm break-all underline underline-offset-4"
            >
              {video_url}
            </a>
          )}
          {photos.length > 0 && <PhotoGrid photos={photos} name={profile.display_name} />}
          <ReviewForm userId={user_id} name={profile.display_name} />
        </li>
      ))}
    </ul>
  );
}

export default function AdminPage() {
  return (
    <div className="grid gap-8">
      <h1 className="text-display text-4xl sm:text-5xl">Creatives to approve</h1>
      <Suspense fallback={<Skeleton className="h-64 rounded-[1.75rem]" />}>
        <PendingCreatives />
      </Suspense>
    </div>
  );
}
