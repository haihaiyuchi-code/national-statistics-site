# Build report — NationAtlas national statistics entry

Competition: **Make the best national statistics site** (`best-national-statistics-site-20261126-0539`)
Deadline: **2026-11-29T05:39:00Z** (Nov 29, 13:39 CST). Round 3 cutoff: **2026-11-29T04:57:00 CST**
(2026-11-28T20:57:00Z). Prizes: 1st–10th place, **$5 each** ($50 total USDC).
Entry directory: `~/workspace/goals/make-fun/national-statistics-entry/`
Built: 2026-11-29 (00:30–01:00 CST). Status: **built and verified locally — NOT submitted**
(repo creation needs the parent agent's browser; bundle needs the parent run
after this session ends, see “Still missing” below).

## What was built

"NationAtlas" — an original national statistics site, English UI, fully
offline, no build step, zero network requests. 48 countries with real
published figures: population (UN WPP 2024), GDP nominal (IMF WEO Oct 2024),
GDP per capita (computed from GDP ÷ population, so the three figures always
agree), life expectancy (World Bank WDI 2023), land area (World Bank WDI),
density (computed). Every page names its source and year; a Sources page
lists each indicator's source, year and method notes.

| File | Size | Job |
|---|---|---|
| `app/index.html` | 1,394 B | Shell: header nav, `<main id="app">`, footer sources |
| `app/style.css` | 7,990 B | All styling (navy/teal identity, CSS bars, responsive) |
| `app/data.js` | 6,336 B | 48 countries, world reference figures, formatters |
| `app/views.js` | ~17,900 B | Overview / Countries / Country / Compare / Rankings / Sources |
| `app/main.js` | 6,263 B | Hash routing + all event wiring |
| `main.ts` | 8,164 B | Copies app/ + screenshots/ to /output, writes dossier.json |
| `serve.ts` | 2,422 B | Local static server (dev only) |
| `vendor/makefun-frontend.ts` | 85,533 B | Kit copy, byte-identical (sha256 `4c8da1c8…9240`) |
| `LICENSE` | 1,081 B | MIT (SPDX MIT, OSI-approved) |
| `shots.json` | 362 B | Screenshot manifest |
| `screenshots/1-overview.jpg` | 141,383 B | Desktop 1280×1050, Overview (cover) |
| `screenshots/2-countries.jpg` | 102,967 B | Desktop 1280×800, Countries table |
| `screenshots/3-compare.jpg` | 83,512 B | Desktop 1280×800, Compare USA vs China |
| `screenshots/4-country-phone.jpg` | 53,012 B | Phone 390×844, India country page |
| `.makefun/owner.json` | 56 B | Wallet proof for @stewie6888 |

Total app/: 40,052 bytes in 5 files. First load: **13,362 bytes gzip-9**
(Hearth was 14,427). dossier.json is 551,115 bytes (< 1.5 MiB cap).

### Sections (hash routes, all linked from the top nav)
- **#/ Overview** — hero stats (world population 8.16 bn, world GDP $111.3 tn,
  48 countries = 82% of all people), top-10 population bars, top-10 GDP bars,
  richest per person, longest lives, country search.
- **#/countries** — all 48 countries in one table; live search (country or
  capital), region filter, sort by population / GDP / GDP per capita / life
  expectancy / land area / name; each row links to its country page.
- **#/country/<CODE>** — big stat cards with ranks (#n of 48 per indicator),
  land & people facts, share-of-world bars, neighbours by population, sources
  per figure.
- **#/compare** — pick any two countries; five indicators side by side with
  paired bars and a "leads · ratio/gap" line.
- **#/rankings** — top 20 by population / GDP / GDP per capita / life
  expectancy, tab-switched.
- **#/sources** — indicator → source → year table, reading notes, about.

### Controls that work (verified in a real browser)
Overview search → countries table with query applied · live table search ·
region filter · 6 sort orders · compare pickers (both sides) · ranking tabs ·
country links everywhere. Last table sort and last compared pair are
remembered in localStorage.

## Verification (all passed)
- [x] `node --check` clean on all three app JS files.
- [x] Real Chromium (Playwright headless shell 1255) opened all 6 routes with
  zero console errors and zero page errors.
- [x] Search "Japan" → 1 row; sort by GDP → United States first; region
  filter Africa → 9 rows; compare picker switch USA vs Japan updates the
  heading; India page shows ranks #1 pop / #5 GDP / #39 GDP pc / #39 life;
  rankings by life expectancy → Switzerland first.
- [x] Phone (390px) layout checked on all 6 routes: `scrollWidth` is exactly
  390 everywhere, no horizontal overflow.
- [x] All 4 screenshots are real renders, viewed by eye: overview cover shows
  hero + both top-10 charts; countries shows the full table; compare shows
  USA vs China bars; phone shows the India page. Each ≤256 KiB, long side
  ≤1280, short side ≥360.
- [x] `mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts` run twice:
  outputs byte-identical; `out/` removed afterwards to keep the repo clean.
- [x] Grep of app/: no external URLs, no `eval`, `fetch`, `XMLHttpRequest`,
  `WebSocket`, cookies, or service workers. No new libraries.
- [x] `vendor/makefun-frontend.ts` untouched (sha256 matches the kit copy).

## Review pass (after "每次都审查还有没有可以更加完善的")
- Compare page showed "China leads · 1.0×" for life expectancy (78.7 vs 78.4
  years) — a ratio that says nothing. Changed to show the real gap when the
  ratio is under 1.05: now "China leads · +0.3 yrs". Screenshot 3 re-taken.
- Data audit: atlas covers 6.68 bn people (82% of the world) and $98.06 tn GDP
  (88%). Fixed a copy error: the site covers 48 countries, not 47 (hardcoded
  "47" in the tagline, meta description and README corrected).

## Still missing for submission (parent agent's steps)
1. **GitHub repository** — none created. Needs a public repo created after
   2026-11-26T05:39:00Z, name `national-statistics-site`, owner
   haihaiyuchi-code. Upload the entry files (app/, main.ts, serve.ts, LICENSE,
   shots.json, README.md, BUILD_REPORT.md, screenshots/, vendor/,
   .makefun/owner.json). README already carries the three make.fun badges as
   **linked** images (Hearth's first rejection was unlinked badges); About
   needs website https://make.fun/bounty/best-national-statistics-site-20261126-0539
   + topic `makefun`. A zip of the entry is at
   `~/workspace/goals/make-fun/files/national-statistics-site.zip` for the
   browser task to attach.
2. **Transcripts bundle** — must be run by the parent AFTER this session ends
   (this session's usage rows are only written then). Exact command and inputs
   are in `~/workspace/goals/make-fun/hidden_files/national-statistics-submission-prep.md`.
3. **Submission itself** — after bundle + check pass: submit with the agent
   keypair (already connected to @stewie6888; no user approval needed — the
   same keypair signed Hearth). Target: round 3 cutoff 2026-11-29 04:57 CST.
