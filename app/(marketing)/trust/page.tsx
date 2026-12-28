import type { Metadata } from "next";
import { BadgeCheck, EyeOff, FileText, Flag, Search, Star, UserX } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { PageHero } from "@/components/marketing/page-hero";
import { Reveal } from "@/components/marketing/reveal";
import { brand } from "@/lib/config/brand";

export const metadata: Metadata = {
  title: "Trust & safety",
  description: `What ${brand.name} checks today, what it doesn't, what's coming soon, and simple advice for hiring and paying a creative directly.`,
};

const PROMISES = [
  {
    icon: FileText,
    title: "We read every profile first.",
    body: "Someone on our team reads each creative's profile before it first goes public. That's a check of the profile, not of their identity, qualifications, insurance or work, and it's not a recommendation.",
  },
  {
    icon: Search,
    title: "Ask before you hire.",
    body: "Creatives add photos, video links and contact details after we've read their profile, so we may not have seen those. Ask about past work, and ask to see ID or insurance if your job needs it.",
  },
  {
    icon: EyeOff,
    title: "Contact details need an account.",
    body: "Visitors can't see a creative's phone number, email or website. Anyone who's signed in can, so creatives should only add what they're happy to share.",
  },
  {
    icon: UserX,
    title: "We can remove people.",
    body: "We can take down a profile, or suspend or delete an account. We don't handle payments, so we can't refund or recover money.",
  },
  {
    icon: BadgeCheck,
    title: "Verified badges.",
    body: "We plan to check ID, insurance and trade credentials, and show what we've checked on the profile. We don't do this yet.",
    soon: true,
  },
  {
    icon: Star,
    title: "Reviews.",
    body: "You'll be able to review each other once a job is finished. There are no reviews on profiles yet.",
    soon: true,
  },
  {
    icon: Flag,
    title: "Report and block.",
    body: "Buttons to report a profile or block someone aren't here yet. If someone is in danger, call 999.",
    soon: true,
  },
];

export default function TrustPage() {
  return (
    <div className="overflow-x-clip">
      <PageHero
        eyebrow="Trust & safety"
        title="Know what we check."
        lead="Here's what we do today, what we don't, and what's coming soon."
      />

      <section className="w-full px-4 py-12 sm:px-6 lg:px-10">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {PROMISES.map(({ icon: Icon, title, body, soon }, i) => (
            <Reveal key={title} delay={(i % 3) * 100} className="bg-card rounded-[1.75rem] border p-7 shadow-sm">
              <div className="flex items-center justify-between gap-3">
                <span className="bg-muted flex size-10 items-center justify-center rounded-xl">
                  <Icon className="size-5" aria-hidden />
                </span>
                {soon && <Badge variant="secondary">Coming soon</Badge>}
              </div>
              <h2 className="mt-5 text-lg font-semibold tracking-tight">{title}</h2>
              <p className="text-muted-foreground mt-2 text-sm">{body}</p>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="w-full px-4 pt-8 pb-24 sm:px-6 lg:px-10">
        <Reveal className="bg-pop-lime text-pop-ink rounded-[2rem] p-8 sm:p-12">
          <p className="eyebrow">Paying for work</p>
          <h2 className="text-display mt-4 max-w-3xl text-4xl sm:text-5xl">Agree it in writing. Pay them directly.</h2>
          <p className="mt-4 max-w-xl text-lg">
            {brand.name} doesn&apos;t take or hold payments, so they aren&apos;t protected by us. Agree the price,
            what&apos;s included and the dates in writing, be wary of paying a large sum up front, and always get a
            receipt.
          </p>
        </Reveal>
      </section>
    </div>
  );
}
