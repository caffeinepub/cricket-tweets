# Specification

## Summary
**Goal:** Build a small “Cricket Tweets” website with navigation, a cricketer image gallery, a famous records page, and a contact mail link, backed by a seeded backend dataset.

**Planned changes:**
- Create the app shell with the title “Cricket Tweets” and global navigation: Home, Cricketers Gallery, Records, Contact.
- Implement a backend data model and query API for seeded lists of (1) famous international cricketers (name, image URL, optional country/era) and (2) famous international cricket records (title, holder, value, year/period, short description).
- Build the Cricketers Gallery page as a responsive grid of cards (image + name), with meaningful alt text and a graceful fallback when an image fails to load.
- Build the Records page to fetch and display records in a readable layout (table or cards) with at least one frontend-only filter or sort control, plus loading/error states.
- Add a Contact section with a mailto link/button to trnahuja@gmail.com (no in-app form or email sending).
- Apply a consistent visual theme (colors, typography, spacing, components) suitable for a cricket media/gallery site, avoiding blue/purple as primary colors.
- Use React Query on the frontend to fetch/caches cricketers and records from the backend, with standard loading/error UI states.

**User-visible outcome:** Users can navigate the “Cricket Tweets” site, browse a responsive gallery of famous cricketers (with images), view famous cricket records with basic filtering/sorting, and click a “Write to us” mail link that opens their email client addressed to trnahuja@gmail.com.
