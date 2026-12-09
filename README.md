# my-apps

Matt's personal apps — plain HTML, no build step, hosted on GitHub Pages.

**Live site:** https://greinert21.github.io/my-apps/

| App | URL | Status |
|---|---|---|
| 🏋️ Workout Tracker | [/workout/](https://greinert21.github.io/my-apps/workout/) | Live |
| 🍽️ Supper Club | [/supperclub/](https://greinert21.github.io/my-apps/supperclub/) | Live (Phase 3) |
| 🎣 StrikeZone | [/strikezone/](https://greinert21.github.io/my-apps/strikezone/) | Live |
| 🌱 GardenMap | [/garden/](https://greinert21.github.io/my-apps/garden/) | Live |
| 🎯 TrebleMaker | [/treblemaker/](https://greinert21.github.io/my-apps/treblemaker/) | Live |
| 🃏 Card Show Desk | [/cardshow/](https://greinert21.github.io/my-apps/cardshow/) | Live |

## Workout Tracker

Mobile-first workout logger built for iPhone (add to Home Screen for the app-like experience).

- **Local-first:** every workout saves to the device immediately (`localStorage`) — works offline at the gym via a small service worker.
- **Features:** Matt's Mon–Fri superset program (2 blocks × 3 exercises × 3 rounds, 25-min sessions) with a circuit engine — the app highlights the next exercise, auto-advances as sets are logged, and auto-starts the between-rounds rest timer. Plus: "today's workout" suggestion, session countdown, last-time hints, PR detection, history, progress charts (top set / est. 1RM / volume), JSON backup/restore.
- **Notion sync:** the Sync button is stubbed until the relay function is deployed (step 4 of the plan). The app POSTs unsynced sessions as JSON to a configurable relay URL that holds the Notion API key.

### Roadmap (from the project brief)

1. ✅ Build app with local saving + stubbed sync
2. ⬅️ Test phone-in-hand, tune layout
3. Create the Notion "Workout Log" database
4. Deploy relay function (Cloudflare Workers / Netlify Functions) and connect sync

## GardenMap

Whole-property planner (~1 acre). A draggable/resizable **fence** marks the
30′ × 70′ vegetable enclosure; fruit trees, berries, grapes, and mushroom logs
place anywhere inside or outside it. Pick a plant, click the map, and it drops a
footprint sized to that plant's spacing — lay out the whole place and see how it
fits. Categorized plant palette (~32 presets), Plant/Erase/Fence tools, zoom +
Fit, undo, live counts, JSON backup, and PNG export. Single static file, all
state in `localStorage`.

## Updating

Everything is static — edit a file, commit, push (or edit directly on github.com), and Pages redeploys automatically in ~1 minute.

## TrebleMaker

Darts practice coach — not a game scorer, the board already does that.

- **Drill library → configured instances.** Pick a template (20 Ladder, Double
  Rotation, Bullseye Lock, Cricket Router, Count-Up, 501, Warm-Up), set its clock
  or target and its pace, name it. The same template twice with different settings
  is normal: "20s — Morning" at 15s and "20s — Deliberate" at 30s chart separately.
- **Pace keeper**, 15s to 3 min. It is what makes a time-boxed score comparable
  day to day — without it, throwing faster just buys a bigger number.
- **Two input tiers.** Enter one number at the end, or tap every dart and let the
  app score it. The Cricket Router referees the Twist either way.
- **Free Throw** — pace keeper plus named tally counters, its own history.
- Single static file, `localStorage`, offline via a service worker.

## Card Show Desk

Phone-first desk for selling Pokémon cards at a show: the show list with sold comps,
PSA 5–10 sales, flags, piles, walk-away prices and a deal checker for dealer offers.

- **Source lives in `TC App`** (research, CSVs, `tools/build.py`). This folder is the
  built copy: `index.html` + `data.json` from `TC App/app/`. Don't edit it here.
- Tags, conditions, walk-aways, sales, offers and fee settings sync through the
  shared Supabase `sync_records` table (`cs_` table names, own auth key `cs_auth_v1`),
  same pattern as Workout/TrebleMaker. Signed out, everything stays on the device.
- Offline via `sw.js` (pre-caches `data.json` for weak show-floor signal). Bump `CACHE`
  on every deploy.
