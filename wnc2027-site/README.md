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
| `event.ts` | Name, dates (drives the countdown), Instagram, **registration link**, nav, `comingSoon` (which sections show a "coming soon" panel) and `draft` (set `false` to remove the "draft agenda" bar) |
| `agenda.ts` | Days, session types and every session (time, room, facilitators) |
| `venue.ts` | Venue details, getting here, where to stay, rooms (floor plan), packing list |
| `facilitators.ts` | Facilitator cards. Add `photo: "https://…"` to replace the eye avatar |
| `committee.ts` | Conference committee (CC) by team. Same `photo` option |
| `faq.ts` | FAQ questions and answers |

Facilitators, the CC, the venue and registration show a **coming soon** panel while their flag in `EVENT.comingSoon` is `true`. Fill in the matching data file, then set the flag to `false`. The agenda is still a draft.

## The logo

`src/brand/logoPaths.ts` is the supplied logo animation traced to vector, so the eye can blink and follow the cursor.
The original GIFs are kept untouched in `public/brand/` for social posts and reuse.

## Structure

```
src/
  brand/        traced logo geometry (generated)
  components/   one file per section + Eye, Logo, Reveal
  data/         all editable content (typed)
  hooks/        gaze (eye tracking), countdown, scroll-spy, count-up, localStorage
  lib/          time helpers
  styles/       global.css
  types.ts      shared interfaces
```

## Copyright

© 2026 Enkhluun ([@enxlun](https://github.com/enxlun)). All rights reserved. See [LICENSE](../LICENSE).
The WNC 2027 name and logo and the AIESEC name and marks belong to AIESEC in Mongolia / AIESEC International.
