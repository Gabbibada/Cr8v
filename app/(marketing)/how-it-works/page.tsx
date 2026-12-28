import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { PageHero } from "@/components/marketing/page-hero";
import { Reveal } from "@/components/marketing/reveal";

export const metadata: Metadata = {
  title: "How it works",
  description:
    "Browse creatives, see their work, then get in touch and agree the price between you. Free for the launch.",
};

const STEPS = [
  {
    title: "Find someone you like.",
    body: "Search creatives by what they do and where they are. Look through their photos and videos. You don't need an account to browse.",
  },
  {
    title: "Get in touch.",
    body: "Join free to see the contact details a creative has shared. Then call, email or visit their website, and tell them what you need.",
  },
  {
    title: "Agree the details.",
    body: "Settle the price, the dates, what's included and how you'll pay. Get it in writing before any work starts.",
  },
  {
    title: "Pay them directly.",
    body: "Pay in the way you've both agreed, and get a receipt. We don't handle the money or take a cut, so we can't refund or recover it.",
  },
];

const GOOD_TO_KNOW = [
  {
    title: "Creatives first",
    body: "We're starting with creative work, like photography, design, video, styling and music. Trades, home services and other pros are coming soon.",
  },
  {
    title: "What we check",
    body: "We read each profile before it first goes public. We don't check identity, qualifications or insurance, so ask about anything that matters for your job.",
  },
  {
    title: "Job posts and quotes",
    body: "Describe your job once, then compare quotes side by side.",
    soon: true,
  },
  {
    title: "Bookings, packages and reviews",
    body: "Book a slot, choose a ready-made package, and review each other when the work's done.",
    soon: true,
  },
];

export default function HowItWorksPage() {
  return (
    <div className="overflow-x-clip">
      <PageHero
        eyebrow={
          <>
            Browse · Contact · <span className="text-brand">Agree</span>
          </>
        }
        title="Hiring, sorted in four steps."
        lead="Whether it's a one-hour photo shoot or a whole new brand, it works the same way."
      />

      <section className="w-full px-4 py-12 sm:px-6 lg:px-10">
        <ol className="grid gap-4 md:grid-cols-2">
          {STEPS.map(({ title, body }, i) => (
            <Reveal as="li" key={title} delay={i * 100} className="bg-card rounded-[1.75rem] border p-8 shadow-sm">
              <span className="text-display text-brand text-5xl">{i + 1}</span>
              <h2 className="mt-4 text-2xl font-semibold tracking-tight">{title}</h2>
              <p className="text-muted-foreground mt-2">{body}</p>
            </Reveal>
          ))}
        </ol>
      </section>

      <section className="w-full px-4 py-16 sm:px-6 lg:px-10">
        <Reveal>
          <h2 className="text-display text-4xl sm:text-5xl">Good to know.</h2>
        </Reveal>
        <dl className="mt-10 grid gap-x-10 gap-y-8 sm:grid-cols-2">
          {GOOD_TO_KNOW.map(({ title, body, soon }, i) => (
            <Reveal key={title} delay={i * 80} className="border-t pt-6">
              <dt className="flex flex-wrap items-center gap-2 font-semibold">
                {title}
                {soon && <Badge variant="secondary">Coming soon</Badge>}
              </dt>
              <dd className="text-muted-foreground mt-2">{body}</dd>
            </Reveal>
          ))}
        </dl>
      </section>

      <section className="w-full px-4 pt-8 pb-24 text-center sm:px-6 lg:px-10">
        <Reveal>
          <h2 className="text-display text-4xl sm:text-5xl">Got a project in mind?</h2>
          <p className="text-muted-foreground mx-auto mt-4 max-w-md text-lg">
            It&apos;s free to browse, and there&apos;s no obligation to hire.
          </p>
          <Button size="lg" className="mt-8" asChild>
            <Link href="/creatives">
              Find a creative <ArrowRight data-icon="inline-end" />
            </Link>
          </Button>
        </Reveal>
      </section>
    </div>
  );
}
