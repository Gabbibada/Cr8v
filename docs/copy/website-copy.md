# Cr8v — website copy

> **Status:** Draft v3 · 28 Dec 2026 · UK English
> **Source of truth for claims:** `docs/BLUEPRINT.md`. Anything marked **[TBC]** depends on a decision that isn't final (launch dates, ID checks). Don't ship those lines until the number is confirmed.
> **Launch model:** free for the launch, and Cr8v takes no part in payments ([decision 0002](../decisions/0002-free-launch-no-payments.md)). Never promise held, protected or guaranteed payment, or refunds.
> **Only claim what's live.** Every present-tense claim on the public site must be true today. A planned feature needs a "Coming soon" label next to it. When a feature ships, update its page and this file in the same pull request.
> **Live today:** free sign-up as a creative or a client; creative profiles read by an admin before they first go public; public browsing and search; up to 10 photos and a video link; contact details for anyone signed in; admins can take down, suspend or delete.
> **Not live:** ID, insurance or trade-card checks; badges; reviews; report and block; job posts, quotes, bookings and packages; AI help; every kind of pro except creatives.
> Sections marked **Not live** below are drafts for later. Don't publish them until the feature exists.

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
- Say what we check exactly: we read a profile before it first goes public. Never "trusted", "vetted", "verified" or "safe" about a person.
- Say "client" and "creative" for what's live now. Keep "pro" for the wider plan.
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
- `description`: `Find photographers, designers, stylists and other creatives. See their work, contact them and deal with them directly. Free for the launch.`

---

## 1. Global

### Header nav
- Find a creative · How it works · Categories · For pros · Trust & safety · Sign in · **Join**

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
- **Eyebrow:** Creatives wanted · South Yorkshire & Manchester
- **H1:** Skilled people for every job.
- **Sub:** We're starting with creatives: photographers, designers, stylists and more. See their work, get in touch and deal with them directly. Free for the launch.
- **Primary CTA:** Find a creative
- **Secondary CTA:** I'm a creative
- **Floating tags:** Photo shoots · Logo design · Deal direct

### Three steps to hire
- **Eyebrow:** Your project, your way
- **H2:** Three steps to hire. No middleman.

| Step | Lead | Body |
|---|---|---|
| **Browse** | See their work first. | Search by service and location, then look through photos and videos. You don't need an account. |
| **Contact** | Get in touch directly. | Join free to see the contact details a creative has shared, then tell them what you need. |
| **Agree** | Settle it between you. | Agree the price, the dates and what's included in writing, then pay them directly. |

- **Coming soon:** Post a job for quotes, book a slot or buy a ready-made package.

### Categories
- **Eyebrow:** Creatives first · more coming soon
- **H2:** Every kind of skilled work.
- **Sub:** We're open to creatives now, starting in Doncaster, Sheffield and Manchester, with remote work UK-wide. Trades, home services and more will follow.

| Category | Card line | Status |
|---|---|---|
| Creative & Design | Photographers, designers, videographers | Open |
| Digital & Tech | Web design, social content, copywriting | Open |
| Hair & Beauty | Hair, makeup and fashion styling | Open |
| Artisans & Makers | Art, craft and handmade pieces | Open |
| Building & Trades | Electricians, plumbers, decorators | Coming soon |
| Home Services | Handymen, cleaners, gardeners | Coming soon |
| Hire & Transport | Van & driver, small removals | Coming soon |
| Events & Lifestyle | DJs, caterers, tutors | Coming soon |

"Open" means it matches the services a creative can choose in `features/creatives/schemas.ts`.

### Free for the launch
- **H2:** Free for the launch. For everyone.
- **Body:** We bring you together, and the rest is between you. Agree the price and pay each other directly: we don't handle the money or take a cut.
- **Promise cards:**
  - **Clients · £0** to browse, join and get in touch
  - **Creatives · 0%** commission, with no lead fees or subscription · badge: Launch
  - **Every job · 100%** of the price goes straight to your creative

### The "one account" story
- **Eyebrow:** Coming soon · Every trade
- **H2:** Opening a café? That's six pros, not six apps.
- **Body:** A shopfitter, an electrician, a signwriter, a photographer, a web designer and someone to bake the first batch. We're building one place to find all of them, with one account. Creatives like photographers and web designers can join now. The rest are coming soon.

### For creatives
- **Image card H2:** Grow your business.
- **Image card body:** Free for the launch. No commission, no lead fees and no subscription.
- **CTA:** See how it works
- **Panel eyebrow:** For creatives · join now
- **Panel H2:** Show your work. Get found.
- **Benefits:**
  - A free profile, open for anyone to browse
  - Up to 10 photos and a link to your videos
  - Your contact details, shown only to people who sign in
  - Quotes, bookings and reviews **(Coming soon)**
- **CTA:** Create a free account

### Closing band
- **H2:** Got a project in mind?
- **Body:** Have a look at who's here. It's free to browse, and there's no obligation to hire.
- **CTAs:** Find a creative · How it works

---

## 3. How it works (`/how-it-works`)

- **Eyebrow:** Browse · Contact · Agree
- **H1:** Hiring, sorted in four steps.
- **Sub:** Whether it's a one-hour photo shoot or a whole new brand, it works the same way.

1. **Find someone you like.** Search creatives by what they do and where they are. Look through their photos and videos. You don't need an account to browse.
2. **Get in touch.** Join free to see the contact details a creative has shared. Then call, email or visit their website, and tell them what you need.
3. **Agree the details.** Settle the price, the dates, what's included and how you'll pay. Get it in writing before any work starts.
4. **Pay them directly.** Pay in the way you've both agreed, and get a receipt. We don't handle the money or take a cut, so we can't refund or recover it.

**Good to know**
- **Creatives first.** We're starting with creative work, like photography, design, video, styling and music. Trades, home services and other pros are coming soon.
- **What we check.** We read each profile before it first goes public. We don't check identity, qualifications or insurance, so ask about anything that matters for your job.
- **Job posts and quotes (Coming soon).** Describe your job once, then compare quotes side by side.
- **Bookings, packages and reviews (Coming soon).** Book a slot, choose a ready-made package, and review each other when the work's done.

**Closing band:** Got a project in mind? It's free to browse, and there's no obligation to hire. **CTA:** Find a creative

---

## 4. Categories

> **Not live.** There are no category pages yet, and none of the checks, reviews, quotes or bookings mentioned here exist.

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

- **Eyebrow:** Creatives first · more coming soon
- **H1:** Show your work. No lead fees.
- **Sub:** Free for the launch. You don't pay to join or to be listed, and we don't take a cut of what you earn.
- **CTA:** Join as a creative

### Why pros join
- **Your work, front and centre.** Once you're approved, add up to 10 photos and a link to your videos.
- **Keep all of it.** Clients pay you directly, on the terms you agree. We don't handle the money, and we don't take a cut.
- **Easy to find.** Clients can search by service and location, and they don't need an account to see your profile.
- **Clients come straight to you.** Anyone signed in can see the phone number, email or website you choose to add. There's no fee when they get in touch.
- **Quotes and bookings (Coming soon).** Quote on job posts, sell packages and take bookings, all in one dashboard.
- **Badges, reviews and writing help (Coming soon).** Verified badges, reviews from finished jobs, and help writing your profile and quotes.

### Founding Pro offer
- **Eyebrow:** Founding Pro offer · creatives first
- **H2:** Be one of the first.
- **Body:** We're starting with creatives in Doncaster, Sheffield and Manchester, and remote work across the UK. Join now and your profile will be there when clients start looking.
- **Points:**
  - A free profile, with no commission or lead fees
  - New profiles shown first when clients browse
  - A Founding Pro badge **(Coming soon)**
- **CTA:** Create my free profile
- **Don't claim yet:** limited places (there's no limit in place), priority placement (the Terms say how creatives are listed), a direct line to the team, referral links.

### Up and running in four steps
1. **Join and tell us about you.** Say what you do, the services you offer and where you're based.
2. **We read your profile.** Someone on our team approves it, or tells you what to change.
3. **Add your work.** Upload photos, link your videos and add the contact details you want to share.
4. **Get found.** Clients find you and get in touch. Agree the details, do the work and get paid directly.

---

## 6. Fees

There's no fees page at launch, because there are no fees. If that changes, tell users clearly before any fee starts.

---

## 7. Trust & safety (`/trust`)

- **H1:** Know what we check.
- **Sub:** Here's what we do today, what we don't, and what's coming soon.

**Today**
- **We read every profile first.** Someone on our team reads each creative's profile before it first goes public. That's a check of the profile, not of their identity, qualifications, insurance or work, and it's not a recommendation.
- **Ask before you hire.** Creatives add photos, video links and contact details after we've read their profile, so we may not have seen those. Ask about past work, and ask to see ID or insurance if your job needs it.
- **Contact details need an account.** Visitors can't see a creative's phone number, email or website. Anyone who's signed in can, so creatives should only add what they're happy to share.
- **We can remove people.** We can take down a profile, or suspend or delete an account. We don't handle payments, so we can't refund or recover money.

**Coming soon**
- **Verified badges.** We plan to check ID, insurance and trade credentials, and show what we've checked on the profile. We don't do this yet.
- **Reviews.** You'll be able to review each other once a job is finished. There are no reviews on profiles yet.
- **Report and block.** Buttons to report a profile or block someone aren't here yet. If someone is in danger, call 999.

**Paying for work: agree it in writing. Pay them directly.** Cr8v doesn't take or hold payments, so they aren't protected by us. Agree the price, what's included and the dates in writing, be wary of paying a large sum up front, and always get a receipt.

---

## 8. About (`/about`)

- **H1:** Built for people who make things happen.
- **Sub:** A place for clients to meet creatives, with every other kind of skilled work coming soon.
- **Body:**
> Opening a café takes a shopfitter, an electrician, a signwriter, a photographer and a web designer. Today, that's four or five different apps, each with its own account, its own rules and its own reviews.
>
> We're building Cr8v to bring every kind of skilled work into one place, with one account. We've started with creatives: photographers, designers, stylists, musicians and more. Trades, home services and other pros are coming soon.
>
> It's free for the launch, for clients and for creatives. You find each other here, then you agree the price and pay each other directly.
>
> We're starting in Doncaster, Sheffield and Manchester, with remote work open across the UK. We're signing creatives up first, so there's great work to see when clients start looking.

- **Why "Cr8v"?** Because creating isn't only for designers. A new kitchen, a perfect fade and a first-dance playlist all get made by someone skilled.

---

## 9. FAQ

> **Not live.** There's no FAQ page. These answers mention job posts, quotes, ID checks and reporting, so rewrite them before using any.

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

> **Partly live.** The pro onboarding steps below are the later plan, including the ID check. Today a creative adds About me, Services and Location, and photos, video and contact details once approved.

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

> **Not live,** except for ordinary errors. These are for quotes, jobs, waitlists and AI help.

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
| Home | Cr8v · Skilled people for every job. | Find photographers, designers, stylists and other creatives. See their work, contact them and deal with them directly. Free for the launch. |
| How it works | How it works · Cr8v | Browse creatives, see their work, then get in touch and agree the price between you. Free for the launch. |
| For pros | For pros · Cr8v | Free for the launch: no commission, no lead fees, no subscription. Create a profile, show your work and let clients contact you directly. |
| Trust | Trust & safety · Cr8v | What Cr8v checks today, what it doesn't, what's coming soon, and simple advice for hiring and paying a creative directly. |
| About | About · Cr8v | Cr8v is a UK marketplace where clients meet creatives. Trades, home services and other pros are coming soon. |

---

## 13. Pre-launch / recruitment page (`/founding`)

> **Not live.** There's no page, invite link or limit on places yet. Only creatives can join today, so don't post the trades version.

- **Eyebrow:** Doncaster · Sheffield · Manchester
- **H1:** Your trade. Your town. Free to join.
- **Sub:** We're signing up the first pros before we open to customers. Join now, free for the launch, and keep everything you earn.
- **CTA:** Claim my place
- **Proof strip:** Free for the launch · No commission · No lead fees
- **Invite-link variant:** {Name} has saved you a Founding Pro place. It's yours if you join by {date}.
- **Social post (pros):** Sparkies, stylists, decorators, photographers: Cr8v is launching in Doncaster, Sheffield and Manchester. Free for the launch: no lead fees and no commission. Limited places: {link}
