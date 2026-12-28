# 0004 — Public creative profiles

Date: 2026-12-28 · Status: accepted when merged

## Decision

- Anyone can browse approved creatives at `/creatives` and open their profiles.
- **Contact details show only to people who are signed in**, and creatives are told this where they
  enter them. There's no messaging or booking yet, so this is how clients get in touch. It replaces
  "private to the creative and admins" in 0003, and "after hire" in the blueprint until orders exist.
- An admin can take an approved profile down with a note. The creative edits it, removes photos if
  needed, and sends it for approval again.

## How it works

- Visitors read the `public_creatives` view, which lists only the public columns. The tables behind it
  stay closed to them.
- Contact details come from `get_creative_contact`, one creative at a time.
- Newest approved first, 24 to a page.

## Not covered yet

- Distance search: location is a simple text match.
- Checking new photos before they appear. They're public as soon as they're added.
- Limiting how many contact details one account can look up.
