import type { Metadata } from "next";
import { BadgeCheck, EyeOff, Flag, Handshake, LifeBuoy, Star } from "lucide-react";
import { PageHero } from "@/components/marketing/page-hero";
import { Reveal } from "@/components/marketing/reveal";
import { brand } from "@/lib/config/brand";

export const metadata: Metadata = {
  title: "Trust & safety",
  description:
    "Verified badges, checked credentials, honest reviews and simple advice for hiring and paying a pro directly.",
};

const PROMISES = [
  {
    icon: Handshake,
    title: "Clear from the start.",
    body: "Quotes set out the price, the stages and the dates, so you both know what's been agreed before work begins.",
  },
  {
    icon: BadgeCheck,
    title: "Verified badges.",
    body: "A badge on a pro's profile shows what we've checked. If there's no badge, ask to see ID before you hire.",
  },
  {
    icon: BadgeCheck,
    title: "Credentials we've looked at.",
    body: "Gas Safe, NICEIC, NAPIT, CSCS, DBS and insurance documents are reviewed by our team, and we track when they expire.",
  },
  {
    icon: Star,
    title: "Honest reviews.",
    body: "Only people who've completed a job together can leave one. Both sides review blind, so neither can tit-for-tat.",
  },
  {
    icon: EyeOff,
    title: "Contact details stay private until you hire.",
    body: "We hide phone numbers and emails in questions and quotes, so you only share them with someone you've chosen.",
  },
  {
    icon: LifeBuoy,
    title: "Real people when it goes wrong.",
    body: "If a job isn't right, tell us. We'll look into reports and can remove anyone who breaks the rules. We don't handle payments, so we can't refund or recover money.",
  },
  {
    icon: Flag,
    title: "Report and block.",
    body: "On any profile, listing or review.",
  },
];

export default function TrustPage() {
  return (
    <div className="overflow-x-clip">
      <PageHero
        eyebrow="Trust & safety"
        title="Safe to hire. Safe to work."
        lead="Here's what we do, so you don't have to cross your fingers."
      />

      <section className="w-full px-4 py-12 sm:px-6 lg:px-10">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {PROMISES.map(({ icon: Icon, title, body }, i) => (
            <Reveal key={title} delay={(i % 3) * 100} className="bg-card rounded-[1.75rem] border p-7 shadow-sm">
              <span className="bg-muted flex size-10 items-center justify-center rounded-xl">
                <Icon className="size-5" aria-hidden />
              </span>
              <h2 className="mt-5 text-lg font-semibold tracking-tight">{title}</h2>
              <p className="text-muted-foreground mt-2 text-sm">{body}</p>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="w-full px-4 pt-8 pb-24 sm:px-6 lg:px-10">
        <Reveal className="bg-pop-lime text-pop-ink rounded-[2rem] p-8 sm:p-12">
          <p className="eyebrow">Paying your pro</p>
          <h2 className="text-display mt-4 max-w-3xl text-4xl sm:text-5xl">Agree it in writing. Pay them directly.</h2>
          <p className="mt-4 max-w-xl text-lg">
            {brand.name} doesn&apos;t take or hold payments, so they aren&apos;t protected by us. Agree the price and
            stages in writing, be wary of paying a large sum up front, and always get a receipt.
          </p>
        </Reveal>
      </section>
    </div>
  );
}
