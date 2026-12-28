import Link from "next/link";
import { ArrowUpRight, Check, Clock, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import type { CurrentUser } from "@/lib/auth";
import { cn } from "cn";
import { getCreativeContact, getPhotos, type CreativeProfile } from "../queries";
import { ContactForm } from "./contact-form";
import { PhotoManager } from "./photo-manager";
import { ProfileSummary } from "./profile-summary";
import { RefreshWhileWaiting } from "./refresh-while-waiting";
import { VideoForm } from "./video-form";

function Panel({ title, className, children }: { title: string; className?: string; children: React.ReactNode }) {
  return (
    <section className={cn("bg-card grid content-start gap-5 rounded-[1.75rem] border p-6 sm:p-8", className)}>
      <h2 className="text-xl font-semibold tracking-tight">{title}</h2>
      {children}
    </section>
  );
}

export function AwaitingApproval({ profile }: { profile: CreativeProfile }) {
  return (
    <div className="grid gap-4 lg:grid-cols-2">
      <RefreshWhileWaiting />
      <Panel title="Thanks, we've got your profile.">
        <p className="text-muted-foreground">
          Our team is checking it. This page updates by itself when you&apos;re approved, and you&apos;ll see a
          notification here too.
        </p>
        <Button size="lg" className="w-fit" disabled>
          <Clock data-icon="inline-start" /> Awaiting approval
        </Button>
      </Panel>
      <Panel title="What you sent">
        <ProfileSummary {...profile} />
      </Panel>
    </div>
  );
}

export function ChangesRequested({ note }: { note: string | null }) {
  return (
    <Panel title="Your profile needs a small change." className="max-w-2xl">
      <p className="bg-muted rounded-2xl p-4 text-sm break-words whitespace-pre-line">{note}</p>
      <Button size="lg" className="w-fit" asChild>
        <Link href="/onboarding">Edit and resend</Link>
      </Button>
    </Panel>
  );
}

export async function ApprovedDashboard({ user, profile }: { user: CurrentUser; profile: CreativeProfile }) {
  const [photos, contact] = await Promise.all([getPhotos(user.id), getCreativeContact(user.id)]);
  const steps = [
    { label: "Add photos of your work", done: photos.length > 0 },
    { label: "Link to your videos", done: Boolean(profile.video_url) },
    { label: "Add contact details", done: Boolean(contact?.phone || contact?.email || contact?.website) },
  ];
  const done = steps.filter((step) => step.done).length;

  return (
    <div className="grid gap-4 lg:grid-cols-3">
      <Panel title={done === steps.length ? "Your profile is complete." : "Complete your profile."}>
        <p className="text-muted-foreground text-sm">
          {done} of {steps.length} done
        </p>
        <ul className="grid gap-3">
          {steps.map((step) => (
            <li key={step.label} className="flex items-center gap-3 text-sm font-medium">
              <span
                className={cn(
                  "flex size-6 shrink-0 items-center justify-center rounded-full border",
                  step.done && "bg-pop-lime text-pop-ink border-transparent",
                )}
              >
                {step.done && <Check className="size-3.5" aria-hidden />}
              </span>
              {step.label}
              <span className="sr-only">{step.done ? "(done)" : "(to do)"}</span>
            </li>
          ))}
        </ul>
      </Panel>
      <Panel title="About you">
        <ProfileSummary {...profile} />
        <Button variant="outline" className="w-fit" asChild>
          <Link href={`/creatives/${user.id}`}>
            View public profile <ArrowUpRight data-icon="inline-end" />
          </Link>
        </Button>
      </Panel>
      <section className="bg-pop-ink flex flex-col gap-4 rounded-[1.75rem] p-6 text-white sm:p-8">
        <span className="bg-pop-lime text-pop-ink flex size-11 items-center justify-center rounded-2xl">
          <Sparkles className="size-5" aria-hidden />
        </span>
        <h2 className="text-xl font-semibold tracking-tight">Upgrade to Pro</h2>
        <p className="text-sm text-white/75">
          Extra ways to stand out and show more of your work. We&apos;re still building it.
        </p>
        <Button variant="secondary" className="mt-auto w-fit" disabled>
          Coming soon
        </Button>
      </section>
      <Panel title="Photos" className="lg:col-span-3">
        <PhotoManager userId={user.id} photos={photos} />
      </Panel>
      <Panel title="Videos">
        <VideoForm videoUrl={profile.video_url} />
      </Panel>
      <Panel title="Contact details" className="lg:col-span-2">
        <ContactForm contact={contact} />
      </Panel>
    </div>
  );
}
