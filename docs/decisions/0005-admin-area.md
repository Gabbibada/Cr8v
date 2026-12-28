# 0005 — Admin area

Date: 2026-12-28 · Status: accepted when merged

## Decision

- The admin area lives at `/admin`, with its own header: **Approvals** and **Users**.
- Admins can search and filter users, see their details, and suspend, restore or delete them.
- Admin accounts can't be suspended or deleted in the app. Admins are still set in the database.
- It stays on the main address for now. A subdomain such as `admin.cr8v.co.uk` needs our own domain,
  and wouldn't be any safer: what protects the area is the admin check, not the address.

## How it works

- Every admin page calls `requireAdmin`, and the database functions check again.
- `admin_users()` is the only way to list users and their email addresses.
- Suspending sets `profiles.suspended_at`, which hides the person and cuts off access at once, and bans
  them in Supabase Auth, which stops them signing in.
- Deleting removes their photos, then the account; everything else goes with it.

## Not covered yet

- A record of which admin did what.
- Telling people by email when they're suspended or deleted.
