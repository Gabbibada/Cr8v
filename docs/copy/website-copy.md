# Cr8v — website copy

> **Status:** Draft v2 · 28 Dec 2026 · UK English
> **Source of truth for claims:** `docs/BLUEPRINT.md`. Anything marked **[TBC]** depends on a decision that isn't final (launch dates, ID checks). Don't ship those lines until the number is confirmed.
> **Launch model:** free for the launch, and Cr8v takes no part in payments ([decision 0002](../decisions/0002-free-launch-no-payments.md)). Never promise held, protected or guaranteed payment, or refunds.
> **Release scope:** written for **MVP 1**. There's no chat at launch, so the copy says "questions", "quote revisions" and "order updates", not "message". Lines marked **[MVP 2]** go live with messaging.

---

## 0. Voice

**Cr8v** (say "creative") is for anyone who makes, fixes, styles, shoots, builds or moves things for a living, and for the people who hire them.

| We are | We aren't |
|---|---|
| Plain-spoken and local. "We introduce you. The rest is between you." | Corporate. "Leveraging a frictionless talent ecosystem." |
| Confident about the craft. Pros are skilled people, not "taskers". | Gig-economy cheap. No "hustle", no "side gig". |
| Fair, and we show the numbers. | Vague on money or full of small print. |
| Warm, with a light touch of wit. | Jokey about money, safety or someone's home. |

**Rules**
- Say "pro" (or the trade: electrician, stylist). Never "worker", "tasker" or "freelancer" as the catch-all.
- Say "free for the launch". Never "free forever" or "no fees, ever".
- Say "pay your pro directly". Be open that Cr8v doesn't handle the money and can't recover it.
- Don't play on "Cr8v = creative" in every line. Once on a page is plenty.
- Sentence case for headings and buttons.

**Taglines (pick one; the first is the recommendation)**
1. **Skilled people for every job.** (already on the site, and it works)
2. Made, fixed, styled, sorted.
3. From a logo to a loft conversion.
4. Your town's best hands, in one place.

**`lib/config/brand.ts` values**
- `name`: `Cr8v`
- `tagline`: `Skilled people for every job.`
- `description`: `Meet trusted tradespeople, stylists and creatives. Compare quotes, choose who's right and deal with them directly. Free for the launch.`

---

## 1. Global

### Header nav
- How it works · Categories · For pros · Sign in · **Join**

### Footer
- **Strapline:** Skilled people for every job. On-site in Doncaster, Sheffield and Manchester. Remote work across the UK.
- **Hire:** How it works · Categories · Staying safe · Cost guides
- **Work:** Become a pro · Founding Pro offer · Pro help
- **Cr8v:** About · Trust & safety · Help centre · Contact
- **Legal:** Terms · Privacy · Cookies · Community rules
- **Small print:** © 2026 Cr8v.

### Cookie banner
> We use essential cookies to keep you signed in. With your OK, we'd also use analytics cookies to see what's working.
> **Buttons:** Essential only · Accept all · Choose

---

## 2. Home page

Section order matches `app/(marketing)/page.tsx`.

### Hero
- **Eyebrow:** Founding Pros wanted · South Yorkshire & Manchester
- **H1:** Skilled people for every job.
- **Sub:** Trusted tradespeople, stylists and creatives near you. Compare quotes, choose who's right and deal with them directly. Free for the launch.
- **Primary CTA:** Find a pro
- **Secondary CTA:** I'm a pro
- **Floating tags:** `@sam.sparks` · `@leah.styles` · `3 quotes in 2 hours`
  - Note: "3 quotes in 2 hours" reads as a claim. Keep it clearly illustrative, or swap to "Quotes, not callouts" until we have real data.

### Search box (when it ships)
- **Label:** What do you need done?
- **Placeholder (rotating):** "Fix a dripping tap in Doncaster this weekend" · "Logo for my new café" · "Man with a van, Saturday morning" · "Bridal hair for six, in Sheffield"
- **Helper:** Describe it in your own words. We'll find the right pros.

### Three ways to hire
- **Eyebrow:** Your job, your way
- **H2:** Three ways to hire. No middleman.

| Mode | Lead | Body |
|---|---|---|
| **Book** | Pick a time, done. | Choose a pro and a free slot at a clear fixed or hourly price. Ideal for cleaning, handyman jobs and haircuts. |
| **Buy** | Packages, priced up front. | A logo, a product shoot, a website: choose a ready-made package with the price and delivery date shown. |
| **Brief** | Describe it, compare quotes. | Post your project, get a handful of structured quotes, and choose the pro who fits the job best. |

### Categories
- **Eyebrow:** Eight categories · one account
- **H2:** Every kind of skilled work.
- **Sub:** From a rewire to a wedding DJ. On-site pros in Doncaster, Sheffield and Manchester; remote work UK-wide.

| Category | Card line |
|---|---|
| Building & Trades | Electricians, plumbers, decorators |
| Home Services | Handymen, cleaners, gardeners |
| Hair & Beauty | Mobile and salon stylists, barbers |
| Hire & Transport | Van & driver, small removals |
| Creative & Design | Photographers, designers, videographers |
| Digital & Tech | Web design, development, marketing |
| Artisans & Makers | Bespoke furniture, signwriting |
| Events & Lifestyle | DJs, caterers, tutors |

### Free for the launch
- **H2:** Free for the launch. For everyone.
- **Body:** We bring you together, and the rest is between you. Agree the price and pay your pro directly: we don't handle the money or take a cut.
- **Promise cards:**
  - **Customers · £0** to post a job or ask for quotes
  - **Pros · 0%** commission, with no lead fees or subscription · badge: Launch
  - **Every job · 100%** of the price goes straight to your pro

### The "one account" story (new section, optional)
- **Eyebrow:** One account. Every trade.
- **H2:** Opening a café? That's six pros, not six apps.
- **Body:** A shopfitter, an electrician, a signwriter, a photographer, a web designer and someone to bake the first batch. Find all of them here, with one account and one place to compare them.

### For pros
- **Image card H2:** Grow your business.
- **Image card body:** Free for the launch. No commission, no lead fees and no paying to quote.
- **CTA:** Become a Founding Pro
- **Panel eyebrow:** Founding Pro offer · limited places
- **Panel H2:** Everything you need to win work.
- **Benefits:**
  - A professional profile and portfolio
  - Quotes, bookings and job details in one place
  - Verified badges for ID, insurance and trade cards
  - AI help writing your profile and quotes
- **CTA:** Create a free account

### Closing band (new, optional)
- **H2:** Got a job in mind?
- **Body:** Tell us about it in a sentence. It's free, and there's no obligation to hire.
- **CTAs:** Post a job · Browse pros

---

## 3. How it works (`/how-it-works`)

- **H1:** Hiring, sorted in four steps.
- **Sub:** Whether it's a 30-minute trim or a three-month extension, it works the same way.

1. **Tell us what you need.** Describe the job in your own words and add a photo or two. Our job assistant turns it into a clear brief and asks anything a pro would want to know.
2. **Choose your pro.** Book a slot, buy a package, or compare quotes side by side. See reviews, portfolios and verified badges before you decide.
3. **Agree the details.** Settle the price, the dates and how you'll pay with your pro. You pay them directly: we don't handle the money or take a cut.
4. **Confirm and review.** When the work's done, you both confirm it. Then you each leave a review.

**Good to know**
- **Questions before you hire.** Pros can ask about your job, and your answers are shared with everyone quoting, so you only explain once.
- **Want a different price?** Ask for a revised quote with a short note.
- **On the day.** Once you've hired, you'll both see each other's phone number for things like parking or running late.
- **[MVP 2]** Message pros directly, from the first question to the final sign-off.

**Price guidance**
> When you post a job, we show a rough price range for that kind of work in your area. It's a guide only, not a quote, so the pros will price your actual job.

---

## 4. Categories

### Hub (`/categories`)
- **H1:** What do you need done?
- **Sub:** Eight categories, hundreds of skills, one account.

### Category page template (`/categories/[slug]`)
- **H1:** {Category} in {Area}
- **Sub:** {Example line}. Compare pros, get quotes and deal with them directly.
- **Trust strip:** Verified badges · Reviews from completed jobs · Free for the launch
- **Empty area (supply not live):** We're still signing up {category} pros in {area}. Leave your email and we'll tell you the moment they're bookable.
- **Waitlist CTA:** Tell me when it's live

### Category intros

**Building & Trades**
> Rewires, leaks, plastering and full redecorations. Our trades show their credentials up front: Gas Safe, NICEIC or NAPIT, CSCS and public liability insurance, checked by us. Bigger jobs can be quoted in stages.

**Home Services**
> Cleaners, handymen, gardeners and flat-pack heroes. Book a time that suits you at a clear price, or post the job and get quotes.

**Hair & Beauty**
> Stylists, barbers, makeup artists and nail techs, at their chair or at your door. See their work and pick a slot.

**Hire & Transport**
> A van and a driver for a move, a tip run or that sofa you bought online. Book by the hour and know the price before they turn up.
> *(Self-drive van hire is coming later. Don't promise it yet.)*

**Creative & Design**
> Logos, brand identities, illustration, photography, video and music. Buy a package, or brief a creative for something bespoke.

**Digital & Tech**
> Websites, development, marketing, copywriting and IT support, from pros anywhere in the UK. Files delivered and approved in one place.

**Artisans & Makers**
> Bespoke furniture, ceramics, signwriting, upholstery and metalwork. One-off pieces from people who make things properly.

**Events & Lifestyle**
> DJs, caterers, event stylists, tutors and personal trainers. Everything for the big day, or the everyday.

---

## 5. For pros (`/pros`)

- **Eyebrow:** For tradespeople, stylists, makers and creatives
- **H1:** More work. No lead fees.
- **Sub:** Free for the launch. You don't pay to join, list or quote, and we don't take a cut of what you earn.
- **CTA:** Become a Founding Pro

### Why pros join
- **No pay-to-quote.** Every job takes a limited number of quotes, ranked by fit, not by who's fastest to the button. No race to the bottom.
- **Keep all of it.** Customers pay you directly, on the terms you agree. We don't handle the money, and we don't take a cut.
- **Better briefs.** Our job assistant gets customers to explain the job properly, with photos, so you waste fewer site visits.
- **Your credentials, front and centre.** Verified badges for ID, insurance and trade cards show customers you're the real deal.
- **Run your business here.** Quotes, bookings and job details in one dashboard.
- **Writing help.** Turn a few bullet points into a profile, a service description or a quote.

### Founding Pro offer
- **H2:** Be one of the first. Stand out from day one.
- **Body:** Join in Doncaster, Sheffield or Manchester before we open to customers, and you'll be on the platform, with your badge, when the first jobs come in.
- **Perks:**
  - A permanent Founding Pro badge
  - Priority placement at launch
  - A direct line to the team to shape what we build
  - A referral link to invite other pros **[TBC: reward]**
- **Scarcity line:** Limited places in each city. **[TBC: e.g. 300 per city]**
- **CTA:** Claim my Founding Pro place

### How it works for pros
1. **Build your profile.** Add your photo, services, prices, portfolio and where you work.
2. **Get verified.** Quick ID check, plus your insurance and trade cards if your work needs them.
3. **Win work.** Quote on jobs that match you, sell packages, or open your diary for bookings.
4. **Do the job.** Agree the details, do the work and get paid directly by your customer.

### Bring your own clients
> Send your existing customers your own booking link, and keep every job in one place.

---

## 6. Fees

There's no fees page at launch, because there are no fees. If that changes, tell users clearly before any fee starts.

---

## 7. Trust & safety (`/trust`)

- **H1:** Safe to hire. Safe to work.
- **Sub:** Here's what we do, so you don't have to cross your fingers.

- **Clear from the start.** Quotes set out the price, the stages and the dates, so you both know what's been agreed before work begins.
- **Verified badges.** A badge on a pro's profile shows what we've checked. If there's no badge, ask to see ID before you hire. **[TBC: which ID checks we run]**
- **Credentials we've looked at.** Gas Safe, NICEIC, NAPIT, CSCS, DBS and insurance documents are reviewed by our team, and we track when they expire.
- **Honest reviews.** Only people who've completed a job together can leave one. Both sides review blind, so neither can tit-for-tat.
- **Contact details stay private until you hire.** We hide phone numbers and emails in questions and quotes, so you only share them with someone you've chosen.
- **Real people when it goes wrong.** If a job isn't right, tell us. We'll look into reports and can remove anyone who breaks the rules. We don't handle payments, so we can't refund or recover money.
- **Report and block.** On any profile, listing or review.

**Paying your pro: agree it in writing. Pay them directly.** Cr8v doesn't take or hold payments, so they aren't protected by us. Agree the price and stages in writing, be wary of paying a large sum up front, and always get a receipt.

---

## 8. About (`/about`)

- **H1:** Built for people who make things happen.
- **Body:**
> Opening a café takes a shopfitter, an electrician, a signwriter, a photographer and a web designer. Today, that's four or five different apps, each with its own account, its own rules and its own reviews.
>
> Cr8v puts every kind of skilled work in one place: the trades, the stylists, the makers and the creatives. One account, and one reputation that follows a pro from job to job.
>
> It's free for the launch, for customers and for pros. We introduce you, then you agree the price and pay each other directly.
>
> We're starting in Doncaster, Sheffield and Manchester, with remote work open across the UK. We're signing pros up first, so when you post a job, there's someone great ready to quote.

- **Why "Cr8v"?** Because creating isn't only for designers. A new kitchen, a perfect fade and a first-dance playlist all get made by someone skilled.

---

## 9. FAQ

**For customers**
- **Does it cost anything to post a job?** No. Cr8v is free for the launch. You only pay your pro for their work.
- **When does the pro get paid?** That's between the two of you. Agree when and how you'll pay before work starts, and get it in writing.
- **What if I'm not happy?** Talk to your pro first and give them a chance to put it right. If they've broken our rules, report them. We don't handle payments, so we can't refund you.
- **How do I pay?** Directly, in whatever way you both agree. Be wary of paying a large sum up front, and get a receipt.
- **Are you in my area?** On-site jobs are live in Doncaster, Sheffield and Manchester. Remote work (design, web, marketing and more) is open across the UK. Elsewhere, join the waitlist and we'll tell you when we arrive.
- **Can I get a VAT invoice?** Ask your pro. If they're VAT-registered, they can give you one.

**For pros**
- **Do I pay to quote?** No. Cr8v is free for the launch: no commission, no lead fees, no subscription.
- **How many pros quote on a job?** A limited number, ranked by how well they fit the job, so it's never a free-for-all.
- **When do I get my money?** Customers pay you directly, so agree the timing with them before you start.
- **What do I need to sign up?** Photo ID, and any trade cards or insurance your work needs. We never ask for bank details.
- **Can I hire on Cr8v too?** Yes. One account can do both.

---

## 10. Sign-up, sign-in and onboarding

**Sign up**
- **H1:** Join Cr8v
- **Sub:** Free for the launch, whether you're creating or hiring.
- **Role choice:** I'm a creative · I want to hire a creative
- **Buttons:** Continue with Google · Continue with Apple · Sign up with email
- **Consent line:** By joining, you agree to our Terms and Privacy policy.

**Sign in**
- **H1:** Welcome back
- **Link:** Forgotten your password?
- **Footer:** New to Cr8v? Join free

**Errors and validation**
- Email: "Enter an email address like name@example.com"
- Password: "Use at least 8 characters"
- Wrong details: "That email and password don't match. Try again or reset your password."

**Check your email**
- **H1:** Check your inbox
- **Body:** We've sent a link to {email}. Click it to finish setting up your account.

**Pro onboarding steps**
1. About you: "Tell customers who you are and what you do."
2. Your services: "What do you offer, and how much?"
3. Where you work: "Your postcode and how far you'll travel. Or tick 'remote'."
4. Your work: "Add photos of jobs you're proud of."
5. Get verified: "A quick ID check, plus any trade cards or insurance."

---

## 11. Empty states and system messages

- **No quotes yet:** Pros are looking at your job. Most first quotes arrive within a day. **[TBC: replace with real figure]**
- **No jobs yet (pro):** No matching jobs right now. Make sure your categories and travel distance are set, and we'll email you as soon as one comes in.
- **Area not live:** We're not in {town} yet. Join the waitlist and help us decide where to go next.
- **Hired:** You've chosen {pro}. Here's their number. Agree the final details and how you'll pay directly with them.
- **Completed:** All done. Thanks for using Cr8v. How did it go?
- **AI unavailable:** Our assistant is taking a break. You can still fill in the details yourself below.
- **AI suggestion label:** Suggested by our assistant. Check it and edit anything that's not right.
- **Price guide label:** Guide only. Your actual quotes may differ.
- **404:** This page has gone walkabout. Back to the home page.

---

## 12. SEO metadata

| Page | Title (≤60) | Description (≤155) |
|---|---|---|
| Home | Cr8v · Skilled people for every job | Meet trusted tradespeople, stylists and creatives. Compare quotes, choose who's right and deal with them directly. Free for the launch. |
| How it works | How Cr8v works · Book, buy or brief | Book a slot, choose a package or post a job for quotes, then deal with your pro directly. Free for the launch. |
| For pros | Find work with no lead fees · Cr8v | Free for the launch: no commission, no lead fees, no paying to quote. Become a Founding Pro in Doncaster, Sheffield or Manchester. |
| Category | {Category} in {Area} · Cr8v | Compare verified {category} pros in {Area}. See reviews, get quotes and deal with them directly. |
| Trust | Trust & safety · Cr8v | Verified badges, checked credentials, honest reviews and simple advice for hiring and paying a pro directly. |

---

## 13. Pre-launch / recruitment page (`/founding`)

- **Eyebrow:** Doncaster · Sheffield · Manchester
- **H1:** Your trade. Your town. Free to join.
- **Sub:** We're signing up the first pros before we open to customers. Join now, free for the launch, and keep everything you earn.
- **CTA:** Claim my place
- **Proof strip:** Free for the launch · No commission · No lead fees
- **Invite-link variant:** {Name} has saved you a Founding Pro place. It's yours if you join by {date}.
- **Social post (pros):** Sparkies, stylists, decorators, photographers: Cr8v is launching in Doncaster, Sheffield and Manchester. Free for the launch: no lead fees and no commission. Limited places: {link}
