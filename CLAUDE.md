# Project guide

UK services marketplace (trades, home services, hair & beauty, van hire, creative & digital work).
The product plan is `docs/BLUEPRINT.md`; decisions are in `docs/decisions/`. The product is called
Cr8v; the name lives only in `lib/config/brand.ts`.

## Launch model (decision 0002)

- **Free for the launch.** No commission, service fees, lead fees or subscriptions for anyone.
- **The platform takes no part in payments.** Cr8v is a marketplace where clients meet creatives and
  other pros, and pros meet clients. They agree the price and pay each other directly.
- **Don't build** payments, deposits, held funds, refunds, payouts, commission or Stripe. The old
  design is parked in Appendix A of the blueprint and needs a new decision first.
- **Prices are display-only** (rates, packages, quotes). Accepting a quote records an agreement.
- **Copy must not promise** protected, held or guaranteed payment, or refunds. Say "free for the
  launch", never "free forever".

@AGENTS.md

## Commands

Node 24 (`nvm use`). Docker must be running for the local database.

- `npm run db:start` — start local Supabase (API :54321, Studio :54323, Mailpit :54324)
- `npm run db:reset` — rebuild the local database from `supabase/migrations`
- `npm run db:test` — run pgTAP database tests (RLS) in `supabase/tests`
- `npm run db:types` — regenerate `lib/supabase/database.types.ts` after any migration
- `npm run dev` — app on http://localhost:3000
- `npm run lint && npm run typecheck && npm test && npm run build` — what CI runs

## Architecture rules

- **Cache Components is on.** Anything that reads cookies/session (`getCurrentUser`, the server
  Supabase client) must render inside `<Suspense>`, or the build fails. Keep session reads out of
  layout top levels.
- **Code by domain** in `features/<domain>/`: `schemas.ts` (Zod), `actions.ts` (Server Actions),
  `queries.ts`, `components/`. Route files in `app/` stay thin.
- **Auth:** `lib/auth.ts#getCurrentUser` is the only way to get the signed-in user. Every Server
  Action and Route Handler re-checks the user itself; `proxy.ts` is only an optimistic redirect.
- **Database:** schema changes only via new files in `supabase/migrations/` (never edit an applied
  one). Every table has RLS enabled with explicit policies. Money in integer pence.
- **Supabase clients:** `lib/supabase/server.ts` (user, respects RLS), `client.ts` (browser),
  `admin.ts` (secret key, bypasses RLS — trusted server code only).
- **AI:** all model calls go through `features/ai/run.ts#runStructured`. Register a per-user limit in
  `features/ai/limits.ts`, version prompts, and always keep a manual fallback when AI is unavailable.
  Model choices live in `features/ai/models.ts`.
- **Creative approval:** `creative_profiles.status` changes only through the `submit_creative_profile`
  and `review_creative_profile` database functions. Admins are set in the database (`is_admin`).
- **Public data:** visitors read creatives only through the `public_creatives` view. Never add private
  columns to it. Contact details need a signed-in user (`get_creative_contact`).
- **Email:** send only through `lib/email.ts`, inside `after()`, on top of an in-app notification. It
  does nothing unless `RESEND_API_KEY` and `EMAIL_FROM` are set (Production only on Vercel). Sign-up
  emails are sent by Supabase; the hosted copy of `supabase/templates/` is pasted into its dashboard.
- **Admin:** every page under `app/admin` calls `requireAdmin` inside `<Suspense>`. Users are listed only
  through `admin_users()`. Anything that shows or acts for a person must respect `profiles.suspended_at`.
- **Uploads** go from the browser straight to Supabase Storage, limited by bucket settings and policies.
- **No money moves through the app.** See the launch model above.

## Conventions

- UI from `components/ui` (shadcn/ui, Radix). Add components with `npx shadcn@latest add <name>`.
- UK English in all user-facing copy. Accessible forms: labels, `aria-invalid`, error text.
- Tests: Vitest, colocated as `*.test.ts`. Pure logic gets unit tests.
- Commit on short-lived branches; CI must pass before merging to `main`.
