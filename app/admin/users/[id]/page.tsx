import { Suspense } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { Skeleton } from "@/components/ui/skeleton";
import { DeleteForm, SuspendForm } from "@/features/admin/components/manage-user";
import { UserBadges } from "@/features/admin/components/user-badges";
import { requireAdmin } from "@/features/admin/guard";
import { getUser, type AdminUser } from "@/features/admin/queries";
import { PhotoGrid } from "@/features/creatives/components/photo-grid";
import { ProfileSummary } from "@/features/creatives/components/profile-summary";
import { ReviewForm } from "@/features/creatives/components/review-form";
import { getCreativeContact, getCreativeProfile, getPhotos } from "@/features/creatives/queries";

export const metadata: Metadata = { title: "User", robots: { index: false } };

const dateFormat = new Intl.DateTimeFormat("en-GB", {
  dateStyle: "medium",
  timeStyle: "short",
  timeZone: "Europe/London",
});

function Details({ rows }: { rows: [string, string | null | undefined][] }) {
  return (
    <dl className="grid gap-3 text-sm sm:grid-cols-[9rem_1fr]">
      {rows.map(([label, value]) => (
        <div key={label} className="contents">
          <dt className="text-muted-foreground">{label}</dt>
          <dd className="break-words">{value || "None"}</dd>
        </div>
      ))}
    </dl>
  );
}

async function CreativeSection({ user }: { user: AdminUser }) {
  const [profile, contact, photos] = await Promise.all([
    getCreativeProfile(user.id),
    getCreativeContact(user.id),
    getPhotos(user.id),
  ]);
  if (!profile) return null;

  return (
    <section className="bg-card grid gap-5 rounded-[1.75rem] border p-6 sm:p-8">
      <div className="flex flex-wrap items-baseline justify-between gap-2">
        <h2 className="text-xl font-semibold tracking-tight">Creative profile</h2>
        {profile.status === "approved" && !user.suspended_at && (
          <Link href={`/creatives/${user.id}`} className="text-sm underline underline-offset-4">
            View public profile
          </Link>
        )}
      </div>
      <ProfileSummary about={profile.about} services={profile.services} location={profile.location} />
      {profile.video_url && (
        <a
          href={profile.video_url}
          target="_blank"
          rel="noopener noreferrer"
          className="w-fit text-sm break-all underline underline-offset-4"
        >
          {profile.video_url}
        </a>
      )}
      {photos.length > 0 && <PhotoGrid photos={photos} name={user.display_name} />}
      <Details
        rows={[
          ["Phone", contact?.phone],
          ["Contact email", contact?.email],
          ["Website", contact?.website],
        ]}
      />
      {profile.status === "changes_requested" ? (
        <p className="bg-muted rounded-xl p-4 text-sm whitespace-pre-line">
          <span className="font-medium">You asked them to change:</span> {profile.review_note}
        </p>
      ) : (
        <ReviewForm userId={user.id} name={user.display_name} live={profile.status === "approved"} />
      )}
    </section>
  );
}

async function User({ params }: Pick<PageProps<"/admin/users/[id]">, "params">) {
  const { id } = await params;
  await requireAdmin(`/admin/users/${encodeURIComponent(id)}`);
  const user = await getUser(id);
  if (!user) notFound();

  return (
    <div className="grid gap-6">
      <div className="grid gap-3">
        <h1 className="text-display text-4xl break-words sm:text-5xl">{user.display_name}</h1>
        <UserBadges {...user} />
      </div>
      <section className="bg-card grid gap-5 rounded-[1.75rem] border p-6 sm:p-8">
        <h2 className="text-xl font-semibold tracking-tight">Account</h2>
        <Details
          rows={[
            ["Email", user.email],
            ["Joined", dateFormat.format(new Date(user.created_at))],
            ["Last signed in", user.last_sign_in_at ? dateFormat.format(new Date(user.last_sign_in_at)) : "Never"],
          ]}
        />
      </section>
      <CreativeSection user={user} />
      <section className="bg-card grid gap-5 rounded-[1.75rem] border p-6 sm:p-8">
        <h2 className="text-xl font-semibold tracking-tight">Manage</h2>
        {user.is_admin ? (
          <p className="text-muted-foreground text-sm">Admin accounts can&apos;t be suspended or deleted here.</p>
        ) : (
          <>
            <SuspendForm userId={user.id} name={user.display_name} suspended={Boolean(user.suspended_at)} />
            <DeleteForm userId={user.id} name={user.display_name} email={user.email} />
          </>
        )}
      </section>
    </div>
  );
}

export default function UserPage({ params }: PageProps<"/admin/users/[id]">) {
  return (
    <>
      <Link
        href="/admin/users"
        className="text-muted-foreground hover:text-foreground mb-6 inline-flex items-center gap-1.5 text-sm"
      >
        <ArrowLeft className="size-4" aria-hidden /> All users
      </Link>
      <Suspense fallback={<Skeleton className="h-96 rounded-[1.75rem]" />}>
        <User params={params} />
      </Suspense>
    </>
  );
}
