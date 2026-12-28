import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, BadgeCheck } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Eyebrow } from "@/components/marketing/eyebrow";
import { proImages as img } from "@/components/marketing/images";
import { PageHero } from "@/components/marketing/page-hero";
import { Reveal } from "@/components/marketing/reveal";

export const metadata: Metadata = {
  title: "For pros",
  description:
    "Free for the launch: no commission, no lead fees, no subscription. Create a profile, show your work and let clients contact you directly.",
};

const REASONS = [
  {
    title: "Your work, front and centre.",
    body: "Once you're approved, add up to 10 photos and a link to your videos.",
  },
  {
    title: "Keep all of it.",
    body: "Clients pay you directly, on the terms you agree. We don't handle the money, and we don't take a cut.",
  },
  {
    title: "Easy to find.",
    body: "Clients can search by service and location, and they don't need an account to see your profile.",
  },
  {
    title: "Clients come straight to you.",
    body: "Anyone signed in can see the phone number, email or website you choose to add. There's no fee when they get in touch.",
  },
  {
    title: "Quotes and bookings.",
    body: "Quote on job posts, sell packages and take bookings, all in one dashboard.",
    soon: true,
  },
  {
    title: "Badges, reviews and writing help.",
    body: "Verified badges, reviews from finished jobs, and help writing your profile and quotes.",
    soon: true,
  },
];

const PERKS = [
  { label: "A free profile, with no commission or lead fees" },
  { label: "New profiles shown first when clients browse" },
  { label: "A Founding Pro badge", soon: true },
];

const STEPS = [
  { title: "Join and tell us about you", body: "Say what you do, the services you offer and where you're based." },
  { title: "We read your profile", body: "Someone on our team approves it, or tells you what to change." },
  { title: "Add your work", body: "Upload photos, link your videos and add the contact details you want to share." },
  {
    title: "Get found",
    body: "Clients find you and get in touch. Agree the details, do the work and get paid directly.",
  },
];

export default function ProsPage() {
  return (
    <div className="overflow-x-clip">
      <PageHero
        eyebrow="Creatives first · more coming soon"
        title="Show your work. No lead fees."
        lead="Free for the launch. You don't pay to join or to be listed, and we don't take a cut of what you earn."
      />
      <Reveal delay={300} className="-mt-4 flex flex-wrap justify-center gap-3 px-4">
        <Button size="lg" asChild>
          <Link href="/sign-up?as=creative">
            Join as a creative <ArrowRight data-icon="inline-end" />
          </Link>
        </Button>
      </Reveal>

      <section className="w-full px-4 py-20 sm:px-6 lg:px-10">
        <Reveal>
          <h2 className="text-display text-4xl sm:text-5xl">Why pros join.</h2>
        </Reveal>
        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {REASONS.map(({ title, body, soon }, i) => (
            <Reveal key={title} delay={(i % 3) * 100} className="bg-card rounded-[1.75rem] border p-7 shadow-sm">
              {soon && (
                <Badge variant="secondary" className="mb-3">
                  Coming soon
                </Badge>
              )}
              <h3 className="text-xl font-semibold tracking-tight">{title}</h3>
              <p className="text-muted-foreground mt-2 text-sm">{body}</p>
            </Reveal>
          ))}
        </div>
      </section>

      <section id="founding" className="grid w-full scroll-mt-24 gap-4 px-4 py-12 sm:px-6 md:grid-cols-2 lg:px-10">
        <Reveal className="relative min-h-[26rem] overflow-hidden rounded-[2rem]">
          <Image
            src={img.carpenter}
            alt="A carpenter smiling in his workshop"
            fill
            sizes="(min-width: 768px) 50vw, 100vw"
            placeholder="blur"
            className="object-cover"
          />
        </Reveal>
        <Reveal delay={120} className="bg-brand text-brand-foreground flex flex-col rounded-[2rem] p-8 sm:p-10">
          <Eyebrow className="text-brand-foreground/75">Founding Pro offer · creatives first</Eyebrow>
          <h2 className="text-display mt-4 text-4xl sm:text-5xl">Be one of the first.</h2>
          <p className="text-brand-foreground/85 mt-4">
            We&apos;re starting with creatives in Doncaster, Sheffield and Manchester, and remote work across the UK.
            Join now and your profile will be there when clients start looking.
          </p>
          <ul className="mt-6 grid gap-2.5">
            {PERKS.map(({ label, soon }) => (
              <li key={label} className="flex items-center gap-3 text-sm font-medium">
                <BadgeCheck className="size-4 shrink-0" aria-hidden />
                {label}
                {soon && <Badge variant="secondary">Coming soon</Badge>}
              </li>
            ))}
          </ul>
          <Button
            size="lg"
            variant="outline"
            className="mt-8 w-fit border-white bg-white text-black hover:bg-white/90 hover:text-black dark:border-white dark:bg-white dark:hover:bg-white/90"
            asChild
          >
            <Link href="/sign-up?as=creative">Create my free profile</Link>
          </Button>
        </Reveal>
      </section>

      <section className="w-full px-4 pt-20 pb-24 sm:px-6 lg:px-10">
        <Reveal>
          <h2 className="text-display text-4xl sm:text-5xl">Up and running in four steps.</h2>
        </Reveal>
        <ol className="mt-10 grid gap-x-8 gap-y-8 sm:grid-cols-2 lg:grid-cols-4">
          {STEPS.map(({ title, body }, i) => (
            <Reveal as="li" key={title} delay={i * 80} className="border-t pt-6">
              <span className="text-brand text-sm font-semibold">0{i + 1}</span>
              <h3 className="mt-2 font-semibold">{title}</h3>
              <p className="text-muted-foreground mt-2 text-sm">{body}</p>
            </Reveal>
          ))}
        </ol>
      </section>
    </div>
  );
}
