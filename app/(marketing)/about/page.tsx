import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { PageHero } from "@/components/marketing/page-hero";
import { Reveal } from "@/components/marketing/reveal";
import { brand } from "@/lib/config/brand";

export const metadata: Metadata = {
  title: "About",
  description: `${brand.name} is a UK marketplace where clients meet creatives. Trades, home services and other pros are coming soon.`,
};

export default function AboutPage() {
  return (
    <div className="overflow-x-clip">
      <PageHero
        eyebrow={`About ${brand.name}`}
        title="Built for people who make things happen."
        lead="A place for clients to meet creatives, with every other kind of skilled work coming soon."
      />

      <section className="mx-auto grid max-w-3xl gap-6 px-4 py-12 text-lg sm:px-6">
        <Reveal as="p">
          Opening a café takes a shopfitter, an electrician, a signwriter, a photographer and a web designer. Today,
          that&apos;s four or five different apps, each with its own account, its own rules and its own reviews.
        </Reveal>
        <Reveal as="p" delay={80}>
          We&apos;re building {brand.name} to bring every kind of skilled work into one place, with one account.
          We&apos;ve started with creatives: photographers, designers, stylists, musicians and more. Trades, home
          services and other pros are coming soon.
        </Reveal>
        <Reveal as="p" delay={120}>
          It&apos;s free for the launch, for clients and for creatives. You find each other here, then you agree the
          price and pay each other directly.
        </Reveal>
        <Reveal as="p" delay={160}>
          We&apos;re starting in Doncaster, Sheffield and Manchester, with remote work open across the UK. We&apos;re
          signing creatives up first, so there&apos;s great work to see when clients start looking.
        </Reveal>
      </section>

      <section className="w-full px-4 pt-8 pb-24 sm:px-6 lg:px-10">
        <Reveal className="bg-card rounded-[2rem] border p-8 sm:p-12">
          <p className="eyebrow text-muted-foreground">Why &ldquo;{brand.name}&rdquo;?</p>
          <h2 className="text-display mt-4 max-w-3xl text-4xl sm:text-5xl">
            Because creating isn&apos;t only for designers.
          </h2>
          <p className="text-muted-foreground mt-4 max-w-xl text-lg">
            A new kitchen, a perfect fade and a first-dance playlist all get made by someone skilled.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Button size="lg" asChild>
              <Link href="/sign-up">
                Join free <ArrowRight data-icon="inline-end" />
              </Link>
            </Button>
            <Button size="lg" variant="outline" className="bg-card" asChild>
              <Link href="/pros">I&apos;m a creative</Link>
            </Button>
          </div>
        </Reveal>
      </section>
    </div>
  );
}
