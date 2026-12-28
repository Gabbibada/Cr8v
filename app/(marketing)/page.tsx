import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Check, Clock, Handshake, Mail, Palette, Search } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { CardFan } from "@/components/marketing/card-fan";
import { CategoryCarousel } from "@/components/marketing/category-carousel";
import { ChatTag } from "@/components/marketing/chat-tag";
import { Eyebrow } from "@/components/marketing/eyebrow";
import { proImages as img } from "@/components/marketing/images";
import { Marquee } from "@/components/marketing/marquee";
import { Reveal, WordReveal } from "@/components/marketing/reveal";
import { cn } from "cn";

const HERO_CARDS = [
  { image: img.electrician, alt: "An electrician testing a socket" },
  { image: img.hairSalon, alt: "A hairstylist blow-drying a client's hair" },
  { image: img.carpenter, alt: "A carpenter smiling in his workshop" },
  { image: img.decorator, alt: "Paint rollers striping a wall in bright colours" },
  { image: img.photographer, alt: "A photographer taking a picture" },
  { image: img.removals, alt: "A van being loaded for a house move" },
  { image: img.cleaner, alt: "A cleaner mopping a bright living room" },
];

const HIRING_STEPS = [
  {
    icon: Search,
    title: "Browse",
    lead: "See their work first.",
    body: "Search by service and location, then look through photos and videos. You don't need an account.",
    image: img.photographer,
    tone: "bg-card",
  },
  {
    icon: Mail,
    title: "Contact",
    lead: "Get in touch directly.",
    body: "Join free to see the contact details a creative has shared, then tell them what you need.",
    image: img.designer,
    tone: "bg-pop-blue text-white",
  },
  {
    icon: Handshake,
    title: "Agree",
    lead: "Settle it between you.",
    body: "Agree the price, the dates and what's included in writing, then pay them directly.",
    image: img.hairSalon,
    tone: "bg-card",
  },
];

const CATEGORIES = [
  { name: "Creative & Design", examples: "Photographers, designers, videographers", image: img.photographer },
  { name: "Digital & Tech", examples: "Web design, social content, copywriting", image: img.designer },
  { name: "Hair & Beauty", examples: "Hair, makeup and fashion styling", image: img.hairSalon },
  { name: "Artisans & Makers", examples: "Art, craft and handmade pieces", image: img.carpenter },
  { name: "Building & Trades", examples: "Electricians, plumbers, decorators", image: img.electrician, soon: true },
  { name: "Home Services", examples: "Handymen, cleaners, gardeners", image: img.cleaner, soon: true },
  { name: "Hire & Transport", examples: "Van & driver, small removals", image: img.removals, soon: true },
  { name: "Events & Lifestyle", examples: "DJs, caterers, tutors", image: img.dj, soon: true },
];

const MARQUEE = [
  { label: "Photography", image: img.photographer },
  { label: "Hair & makeup", image: img.hairSalon },
  { label: "Graphic design", image: img.designer },
  { label: "Art & craft", image: img.carpenter },
  { label: "Music & audio", image: img.dj },
  { label: "Illustration" },
  { label: "Videography" },
  { label: "Web design" },
];

const PROMISES = [
  {
    label: "Clients",
    figure: "£0",
    detail: "to browse, join and get in touch",
    className: "-rotate-2 sm:translate-y-4 sm:rotate-[-4deg]",
  },
  {
    label: "Creatives",
    figure: "0%",
    detail: "commission, with no lead fees or subscription",
    className: "bg-brand text-brand-foreground z-10 sm:-translate-y-2 sm:scale-105",
    badge: "Launch",
  },
  {
    label: "Every job",
    figure: "100%",
    detail: "of the price goes straight to your creative",
    className: "rotate-2 sm:translate-y-6 sm:rotate-[4deg]",
  },
];

const CAFE_CREW = ["Shopfitter", "Electrician", "Signwriter", "Photographer", "Web designer", "Baker"];

const PRO_BENEFITS = [
  { label: "A free profile, open for anyone to browse" },
  { label: "Up to 10 photos and a link to your videos" },
  { label: "Your contact details, shown only to people who sign in" },
  { label: "Quotes, bookings and reviews", soon: true },
];

export default function HomePage() {
  return (
    <div className="overflow-x-clip">
      {/* Hero */}
      <section className="w-full px-4 pt-16 pb-20 text-center sm:px-6 sm:pt-24 lg:px-10">
        <Reveal>
          <Eyebrow>
            Creatives wanted · <span className="text-brand">South Yorkshire & Manchester</span>
          </Eyebrow>
        </Reveal>
        <Reveal
          as="h1"
          delay={80}
          className="text-display mx-auto mt-5 max-w-4xl text-5xl sm:text-7xl lg:text-[5.5rem] 2xl:max-w-6xl 2xl:text-[7.5rem]"
        >
          Skilled people for every job.
        </Reveal>
        <WordReveal
          delay={250}
          className="text-muted-foreground mx-auto mt-6 max-w-xl text-lg text-pretty"
          text="We're starting with creatives: photographers, designers, stylists and more. See their work, get in touch and deal with them directly. Free for the launch."
        />
        <Reveal delay={450} className="mt-8 flex flex-wrap justify-center gap-3">
          <Button size="lg" asChild>
            <Link href="/creatives">
              Find a creative <ArrowRight data-icon="inline-end" />
            </Link>
          </Button>
          <Button size="lg" variant="outline" className="bg-card" asChild>
            <Link href="#for-pros">I&apos;m a creative</Link>
          </Button>
        </Reveal>
        <Reveal delay={550} className="relative mx-auto mt-14 max-w-3xl 2xl:max-w-4xl">
          <CardFan cards={HERO_CARDS} />
          <ChatTag className="top-2 left-[6%] rotate-[-6deg] sm:left-[18%]">Photo shoots</ChatTag>
          <ChatTag tone="blue" className="top-10 right-[4%] rotate-[5deg] sm:right-[16%]">
            Logo design
          </ChatTag>
          <ChatTag tone="lime" className="bottom-0 left-1/2 -translate-x-1/2 rotate-[-2deg]">
            Deal direct
          </ChatTag>
        </Reveal>
      </section>

      {/* Three steps to hire */}
      <section id="how-it-works" className="w-full scroll-mt-24 px-4 py-20 sm:px-6 lg:px-10">
        <Reveal className="text-center">
          <Eyebrow>
            Your project, <span className="text-pop-blue">your way</span>
          </Eyebrow>
          <h2 className="text-display mx-auto mt-4 max-w-3xl text-4xl sm:text-6xl">
            Three steps to hire. No middleman.
          </h2>
        </Reveal>
        <div className="mt-14 grid gap-4 md:grid-cols-3">
          {HIRING_STEPS.map(({ icon: Icon, title, lead, body, image, tone }, i) => (
            <Reveal key={title} delay={i * 120} className={cn("rounded-[1.75rem] p-3 shadow-sm", tone)}>
              <div className="relative aspect-[4/3] overflow-hidden rounded-[1.25rem]">
                <Image
                  src={image}
                  alt=""
                  fill
                  sizes="(min-width: 768px) 33vw, 100vw"
                  placeholder="blur"
                  className="object-cover"
                />
                <span className="bg-card/90 text-foreground absolute top-3 left-3 inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-sm font-medium backdrop-blur">
                  <Icon className="size-4" aria-hidden /> {title}
                </span>
              </div>
              <div className="px-3 pt-5 pb-4">
                <h3 className="text-xl font-semibold tracking-tight">{lead}</h3>
                <p
                  className={cn(
                    "mt-2 text-sm",
                    tone.includes("text-white") ? "text-white/80" : "text-muted-foreground",
                  )}
                >
                  {body}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
        <Reveal className="text-muted-foreground mt-8 flex flex-wrap items-center justify-center gap-x-3 gap-y-2 text-center text-sm">
          <Badge variant="secondary">Coming soon</Badge>
          Post a job for quotes, book a slot or buy a ready-made package.
        </Reveal>
      </section>

      {/* Categories */}
      <section id="categories" className="w-full scroll-mt-24 px-4 py-20 sm:px-6 lg:px-10">
        <Reveal className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <Eyebrow>
              Creatives first · <span className="text-brand">more coming soon</span>
            </Eyebrow>
            <h2 className="text-display mt-4 max-w-xl text-4xl sm:text-6xl">Every kind of skilled work.</h2>
          </div>
          <p className="text-muted-foreground max-w-sm">
            We&apos;re open to creatives now, starting in Doncaster, Sheffield and Manchester, with remote work UK-wide.
            Trades, home services and more will follow.
          </p>
        </Reveal>
        <Reveal delay={150} className="mt-12">
          <CategoryCarousel categories={CATEGORIES} />
        </Reveal>
      </section>

      {/* Marquee band */}
      <section aria-label="Creative services you can offer or look for" className="px-3 py-8 sm:px-4 lg:px-6">
        <Marquee items={MARQUEE} className="bg-pop-lime text-pop-ink w-full rounded-[2rem] py-8 sm:py-10" />
      </section>

      {/* Free for the launch */}
      <section
        id="free"
        className="grid w-full scroll-mt-24 items-center gap-16 px-4 py-24 sm:px-6 lg:grid-cols-2 lg:px-10"
      >
        <Reveal>
          <span className="bg-card flex size-11 items-center justify-center rounded-2xl border shadow-sm">
            <Handshake className="size-5" aria-hidden />
          </span>
          <h2 className="text-display mt-6 text-4xl sm:text-6xl">Free for the launch. For everyone.</h2>
          <p className="text-muted-foreground mt-5 max-w-md text-lg">
            We bring you together, and the rest is between you. Agree the price and pay each other directly: we
            don&apos;t handle the money or take a cut.
          </p>
        </Reveal>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3 sm:gap-0">
          {PROMISES.map(({ label, figure, detail, className, badge }, i) => (
            <Reveal key={label} delay={i * 120}>
              <div
                className={cn(
                  "bg-card relative flex min-h-44 flex-col rounded-3xl border p-5 shadow-[0_24px_60px_-28px_rgb(0_0_0/0.35)] transition-transform duration-500 ease-(--ease-fluid) hover:rotate-0 sm:min-h-52",
                  className,
                )}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="text-sm font-medium">{label}</span>
                  {badge && (
                    <span className="bg-card text-foreground rounded-full px-2 py-0.5 text-xs font-semibold">
                      {badge}
                    </span>
                  )}
                </div>
                <span className="text-display mt-4 text-6xl">{figure}</span>
                <span className="mt-auto pt-6 text-xs opacity-75">{detail}</span>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* One account */}
      <section className="w-full px-4 py-20 sm:px-6 lg:px-10">
        <Reveal className="bg-pop-ink grid gap-10 rounded-[2rem] p-8 text-white sm:p-12 lg:grid-cols-[1.1fr_1fr] lg:items-center">
          <div>
            <Eyebrow className="text-white/60">
              Coming soon · <span className="text-pop-lime">Every trade</span>
            </Eyebrow>
            <h2 className="text-display mt-4 text-4xl sm:text-5xl">
              Opening a café? That&apos;s six pros, not six apps.
            </h2>
            <p className="mt-5 max-w-md text-white/75">
              A shopfitter, an electrician, a signwriter, a photographer, a web designer and someone to bake the first
              batch. We&apos;re building one place to find all of them, with one account. Creatives like photographers
              and web designers can join now. The rest are coming soon.
            </p>
          </div>
          <ul className="flex flex-wrap gap-2" aria-label="Pros a new café might hire">
            {CAFE_CREW.map((role, i) => (
              <li
                key={role}
                className={cn(
                  "rounded-full px-4 py-2 text-sm font-medium",
                  i % 3 === 0 ? "bg-pop-lime text-pop-ink" : i % 3 === 1 ? "bg-white/10" : "bg-pop-blue",
                )}
              >
                {role}
              </li>
            ))}
          </ul>
        </Reveal>
      </section>

      {/* For pros */}
      <section id="for-pros" className="grid w-full scroll-mt-24 gap-4 px-4 py-20 sm:px-6 md:grid-cols-2 lg:px-10">
        <Reveal className="relative min-h-[28rem] overflow-hidden rounded-[2rem] text-white">
          <Image
            src={img.tradesman}
            alt=""
            fill
            sizes="(min-width: 768px) 50vw, 100vw"
            placeholder="blur"
            className="object-cover object-top"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent" />
          <div className="relative flex h-full flex-col justify-end p-8">
            <Palette className="size-6" aria-hidden />
            <h2 className="text-display mt-4 text-4xl sm:text-5xl">Grow your business.</h2>
            <p className="mt-3 max-w-sm text-white/80">
              Free for the launch. No commission, no lead fees and no subscription.
            </p>
            <Button
              size="lg"
              variant="outline"
              className="mt-6 w-fit border-white bg-white text-black hover:bg-white/90 hover:text-black dark:border-white dark:bg-white dark:hover:bg-white/90"
              asChild
            >
              <Link href="/pros">See how it works</Link>
            </Button>
          </div>
        </Reveal>
        <Reveal delay={120} className="bg-card flex flex-col rounded-[2rem] border p-8">
          <Eyebrow>
            For creatives · <span className="text-brand">join now</span>
          </Eyebrow>
          <h2 className="text-display mt-4 text-4xl sm:text-5xl">Show your work. Get found.</h2>
          <ul className="mt-8 grid gap-3">
            {PRO_BENEFITS.map(({ label, soon }) => {
              const Icon = soon ? Clock : Check;
              return (
                <li key={label} className="bg-muted flex items-center gap-3 rounded-2xl px-4 py-3 text-sm font-medium">
                  <Icon className="text-brand size-4 shrink-0" aria-hidden />
                  {label}
                  {soon && (
                    <Badge variant="outline" className="ml-auto">
                      Coming soon
                    </Badge>
                  )}
                </li>
              );
            })}
          </ul>
          <Button size="lg" className="mt-8 w-fit" asChild>
            <Link href="/sign-up?as=creative">
              Create a free account <ArrowRight data-icon="inline-end" />
            </Link>
          </Button>
        </Reveal>
      </section>

      {/* Closing */}
      <section className="w-full px-4 pt-8 pb-24 text-center sm:px-6 lg:px-10">
        <Reveal>
          <h2 className="text-display text-4xl sm:text-6xl">Got a project in mind?</h2>
          <p className="text-muted-foreground mx-auto mt-5 max-w-md text-lg">
            Have a look at who&apos;s here. It&apos;s free to browse, and there&apos;s no obligation to hire.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Button size="lg" asChild>
              <Link href="/creatives">
                Find a creative <ArrowRight data-icon="inline-end" />
              </Link>
            </Button>
            <Button size="lg" variant="outline" className="bg-card" asChild>
              <Link href="/how-it-works">How it works</Link>
            </Button>
          </div>
        </Reveal>
      </section>
    </div>
  );
}
