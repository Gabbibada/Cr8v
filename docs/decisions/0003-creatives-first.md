# 0003 — Creatives first, approved by an admin

Date: 2026-12-28 · Status: accepted

## Decision

- M1 builds the creative side before the other kinds of pro.
- People choose at sign-up: **"I'm a creative"** or **"I want to hire a creative"**. They can switch
  from hiring to creative later.
- A creative sends About me, Services and Location. An admin approves it or asks for changes.
- Only approved creatives can add photos, a video link and contact details.
- "Upgrade to Pro" is shown as coming soon. What it includes, and whether it costs anything, is not
  decided. Charging for it needs a new decision (see 0002).

## How it works

- Status only changes through the database functions `submit_creative_profile` and
  `review_creative_profile`, so nobody can approve themselves. A pending profile can't be edited.
- Photos: 10 at most, 5 MB each, enforced by storage rules as well as the page. The browser redraws
  each photo as a JPEG first, which removes hidden data such as GPS position.
- Photos have public addresses. Contact details live in their own table and are private to the
  creative and admins (changed by [0004](0004-public-creatives.md)).
- Notifications are in the app only, until an email service is set up.

## Not covered yet

- Public profiles and browsing.
- Checking photos and links after approval. Nobody reviews them today.
- Editing About me, Services and Location after approval.
