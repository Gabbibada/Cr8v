# 0006 — Privacy and Terms

Date: 2026-12-28 · Status: accepted when merged

## Decision

- Gabbibada Ltd runs the site. Its details live in `lib/config/legal.ts` and show in the footer.
- The minimum age is 18. People confirm it, and agree to the Terms, when they sign up. The version they
  agreed to is stored with their account (`terms_version`).
- Both pages describe what the site does today. **Update them in the same change** as any feature that
  collects something new, shows it to someone new, adds a supplier, cookie or AI feature, or changes how
  creatives are ordered. Then update `version`.

## Before relying on them

- Have both pages checked by someone qualified.
- Turning on Google sign-in needs the same age and terms step, as it skips the sign-up form.

## Promises to keep by hand for now

- Emailing people the reason when they're suspended or deleted, and 30 days' notice to close a creative's
  account unless it's serious.
- Answering requests for a copy of someone's details within a month.
- Emailing people 15 days before a change to the Terms that matters to them.
