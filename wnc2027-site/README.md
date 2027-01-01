# WNC 2027 · Winter National Conference · AIESEC in Mongolia

Conference website built with **Vite + React + TypeScript**. Instagram: [@wnc2027](https://www.instagram.com/wnc2027/).

## Run it

```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # type-checks, then writes the static site to dist/
npm run preview    # serve dist/ locally
```

`dist/` is plain static files (relative paths), so it works on Vercel, Netlify, GitHub Pages or any web host.

## Edit the content

All the words live in typed files in `src/data/`. TypeScript tells you if a field is missing or a room/facilitator id does not exist.

| File | What it controls |
| --- | --- |
| `event.ts` | Name, dates (drives the countdown), Instagram, **registration link (Google Form)**, **pricing tiers**, nav, `comingSoon` (which sections show a "coming soon" panel, including the agenda) and `draft` (set `false` to remove the "draft agenda" bar) |
| `agenda.ts` | Days, session types and every session (time, room, facilitators) |
| `venue.ts` | Venue details, getting here, where to stay, rooms (floor plan), packing list |
| `facilitators.ts` | Facilitator cards. Add `photo: "https://…"` to replace the eye avatar |
| `committee.ts` | Conference committee (CC) by team. Same `photo` option |
| `merch.ts` | Merch shop items. Add `image` and `price` to an item once its design is ready; until then it shows "TBA" |
| `faq.ts` | FAQ questions and answers |

The agenda, facilitators, the CC and the venue show a **coming soon** panel while their flag in `EVENT.comingSoon` is `true`. Fill in the matching data file, then set the flag to `false`.

## Registration & prices

In `src/data/event.ts`: paste the Google Form link into `registerUrl` (while it is empty the Register buttons say "Form coming soon").
`pricing` holds the three tiers; a tier with `price: null` shows as "revealed later", and `open: true` marks the one on sale. The hero, ticket, FAQ and price track all follow it.

## The invitation page (`/invite`)

A second page in the same app: an envelope sealed with the WNC eye that opens into an animated invitation letter with the price on sale.
Send `https://<your-vercel-domain>/invite` by email. The logo on it leads to the main site; the main site never links back to it, and it is marked `noindex`.
Files: `invite/index.html`, `src/invite/`. It reads the same `event.ts`, so the dates, price and form link stay in sync.

## The logo

`src/brand/logoPaths.ts` is the supplied logo animation traced to vector, so the eye can blink and follow the cursor.
The original GIFs are kept untouched in `public/brand/` for social posts and reuse.

## Structure

```
src/
  brand/        traced logo geometry (generated)
  components/   one file per section + Eye, Logo, Knot (corner frame), Reveal
  data/         all editable content (typed)
  hooks/        gaze (eye tracking), countdown, scroll-spy, count-up, localStorage
  lib/          time helpers
  styles/       global.css
  types.ts      shared interfaces
```

## Copyright

© 2026 Enkhluun ([@enxlun](https://github.com/enxlun)). All rights reserved. See [LICENSE](../LICENSE).
The WNC 2027 name and logo and the AIESEC name and marks belong to AIESEC in Mongolia / AIESEC International.
