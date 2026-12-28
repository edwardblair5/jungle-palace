# Jungle Palace · Karana Estate — Agent Handoff Brief

> Share this file (or its raw GitHub URL: `https://raw.githubusercontent.com/edwardblair5/jungle-palace/main/AGENT_HANDOFF.md`) with any other agent to give it complete context on what was built, where every asset came from, and how to extend or update the site.

---

## 1. Live Deployment & Repository

| Item | Value |
| --- | --- |
| **Live Website (HTTPS)** | `https://edwardblair5.github.io/jungle-palace/` |
| **GitHub Repository** | `https://github.com/edwardblair5/jungle-palace` (public, branch `main`) |
| **GitHub Pages Config** | Legacy deploy from `main` branch, root `/` (`.nojekyll` present, HTTPS enforced) |
| **Local Workspace Path** | `/home/antigravity/jungle-palace-website/` |
| **Tech Stack** | Zero-build static HTML5 + Vanilla CSS + Vanilla JS (`data.js` + `app.js`) + 30 WebP images |

---

## 2. File Architecture

```text
jungle-palace-website/
├── index.html          # Semantic HTML5, SEO tags, inline SVG Trishula favicon/logo, 7 sections + Lightbox + mobile drawer
├── styles.css          # Complete Vanilla CSS design system (HSL tokens, limewash grain overlay, responsive breakpoints)
├── data.js             # Single source of truth (window.KARANA_DATA) for all copy, map pins, rooms, schedule, vision, pricing
├── app.js              # Interactive controller for all widgets + eager asset preloader (zero external JS dependencies)
├── .nojekyll           # Disables Jekyll on GitHub Pages
├── AGENT_HANDOFF.md    # This handoff document
└── assets/images/      # 30 web-optimized WebP assets (6.81 MB total)
```

> **Quick-edit tip for next agent:** Almost all copy, room specs, hotspot coordinates (`x`/`y` %), schedule blocks, Trishula views, Scale Ladder stages, and estimator modules live in **`data.js` (`window.KARANA_DATA`)**—you rarely need to touch `index.html` or `app.js` for content updates.

---

## 3. Design System & Visual Direction

- **Palette (`styles.css` `:root`)**:
  - Warm Travertine Limestone (light sections): `--stone-50: hsl(40, 35%, 96%)`, `--stone-100: hsl(39, 32%, 93%)`
  - Canopy Obsidian (dark sections): `--obsidian-950: hsl(146, 22%, 7%)`, `--obsidian-900: hsl(146, 20%, 10%)`, `--obsidian-850: hsl(146, 17%, 13%)`
  - Accents (matched to the Palace's actual limewash + chocolate-gold renovation finishes): `--gold-500: hsl(38, 43%, 50%)`, `--gold-300: hsl(40, 52%, 71%)` (paired with `--obsidian-950` ink on primary buttons for WCAG AAA contrast), `--moss-700: hsl(142, 26%, 23%)`
- **Typography**: `Cormorant Garamond` (editorial display serif), `Plus Jakarta Sans` (body/UI), `JetBrains Mono` (coordinates, specs, tabular numbers), with graceful system serif/sans fallbacks.
- **Tactile Surface Depth**: Fixed SVG fractal-noise limewash grain overlay (`body::after`, `opacity: 0.028`).
- **QA Verified**: Audited in headless Chromium at `1440×900` desktop and `390×844` mobile — **0 console errors**, **0 broken images**, **0px mobile horizontal overflow**.

---

## 4. Implemented Interactive Features

1. **Full-Bleed Cinematic Hero & Live Vantage Switcher** (`#hero-slides`, `#hero-vantage-list`)
   - Subtle slow-zoom on active slide; 4 clickable vantages (`01 Aerial Estate`, `02 Palace Terraces`, `03 Volcano Horizon`, `04 Trishula Twilight`).
   - Telemetry bar: `2+ Hectares · 2 Rivers`, `14 Keys · Up to 20 Guests`, `100% Sober · Direct Only`, `March 15, 2027`.
2. **9-Stop Interactive Aerial Estate Explorer** (`#explorer`)
   - Toggle between **Real Aerial Drone View** (`map-topdown.webp`, bird's-eye capture `DJI_0756.jpg`) and **Architectural Zone Plan** (custom SVG topographic plan with 3 zones + converging rivers).
   - 9 clickable numbered pins + Prev/Next tour controls + quick-jump chip strip + multi-photo thumbnail switcher:
     1. `01` The Five-Storey Palace (`80%, 56%`)
     2. `02` Infinity Pool & Sun Terrace (`72%, 74%`)
     3. `03` Open-Air Dojo & Meditation Pavilion (`74%, 18%`)
     4. `04` Acoustically-Treated Music Studio (`86%, 41%`)
     5. `05` Sauna & Cold Plunge Ritual Deck (`52%, 74%`)
     6. `06` 70-Are Designed Jungle & Two Rivers (`36%, 52%`)
     7. `07` Wooden Lofts & Villa D (`24%, 25%`)
     8. `08` Trishula Bio Dome — Bio Arc MBS (`16%, 55%`)
     9. `09` Private Waterfall, Cave & Melukat (`84%, 86%`)
   - Clicking the main inspector photo expands full-screen into the Lightbox and allows Prev/Next stepping across all 9 estate stops.
3. **Filterable Suites & Sanctuary Spaces + Fullscreen Lightbox** (`#spaces`, `#space-lightbox`)
   - 12 cards filterable by `All Spaces`, `Palace Suites`, `Private Villas`, `Work & Creative`, and `Wellness & Ritual`.
   - Real room names and limewash/gold/microcement finish notes sourced from Notion's `Karana Room Board`.
   - Keyboard-navigable Lightbox (`←`, `→`, `Esc`).
4. **6-Day Offsite Blueprint + Rain-Day Protocol + Connection Menu** (`#week`)
   - Interactive Day 01 → Day 06 schedule built directly from `Business Model & Numbers`.
   - Live **Preview Rain-Day Protocol** toggle (`#rain-protocol-toggle`) that swaps outdoor afternoon blocks into wet-season indoor/covered backups (`Policies & Contracts`).
   - 6-card Facilitated Connection Exercise Menu (`Personal Timelines`, `The Hot Seat`, `12-Month Pre-Mortem`, `"What I Need From You"`, `Silent Jungle Morning`, `Cold Plunge + Breathwork`).
5. **Trishula Bio Dome Showcase & Civilization Design Scale Ladder** (`#vision`)
   - 5-tab architectural viewer (`Twilight Glow`, `Daylight Form`, `Canopy Aerial`, `Bamboo Interior`, `Sculptural Spa`) with specs (`50 m²`, `4–6 wk`, `C-NEG`, `$97K`).
   - Interactive 5-stage Scale Ladder (`The Sanctuary → The Residency → The Town Model → The SEZ → Conscious Cities`) + 5 ecosystem ventures (`Karana Estate`, `Bio Arc & Trishula`, `Earth Lab`, `Regeneresis`, `Civilization Design`).
6. **Live Full-Estate Buyout Estimator** (`#estimator`)
   - Implements the locked direct rate card from `Business Model & Numbers`:
     - Guests slider: `10–20` (`min(g, 14)` single occupancy at `$1,000 pp/night`; `max(0, g - 14)` shared beyond 14th key at `$700 pp/night`; `$50,000` 5-night floor)
     - Duration toggle: `5 Nights` vs `6 Nights (Recommended)` (`Night 6 = $750 pp`, 25% off)
     - Tax & service charge: `+10% PBJT`, `$0 service charge`
     - Selectable focus modules + 1-click **Carry This Configuration Into Inquiry** button.
7. **Direct Inquiry & Copyable Brief Generator** (`#inquire`)
   - Dual-track tabs (`Book a 2027 Offsite / Buyout` vs `Early Access & Scouting Visit`), pre-populated from the estimator.
   - Generates a structured plain-text brief with one-click clipboard copy for Telegram/WhatsApp/email (no backend required yet).

---

## 5. Source Material & Provenance

### Notion Workspace (`Karana HQ`)
- `Karana Command Center` — launch target (Mar 15, 2027), positioning ("Deep work in paradise"), headline 2027 plan
- `🧭 Strategy & Vision (consolidated)` — Civilization Design scale ladder, 5 ventures, corporate buyout pivot, fully sober policy
- `📊 Business Model & Numbers` — locked rate card, 14 keys / 18 beds / 20 max capacity, 6-day offsite template, payment rails (SWIFT / Wise / USDT-USDC)
- `📜 Policies & Contracts` — sober venue rules, PBJT vs 0% service charge, Rain & Weather protocol, Safety Pack index
- `💰 Sales System` — ICP positioning, connection exercise menu, sensory flow-state disclaimer (non-therapeutic + photosensitive screening)
- `Karana Room Board` — real room names & limewash/gold/microcement finishes
- `Design & Dope Stuff` — "A House is a shelter. A Resort is an escape. A Palace is a Center of Gravity."

### Google Drive (`edwardblair5@gmail.com`)
- `Jungle Palace - Private Index` (`00 START HERE - Jungle Palace Index`)
- `Jungle Palace Project: Website Content & Strategy` & `Landing Page Copy`
- `Karana_Estate_Presentation.pptx` (March 2026) — Trishula specs, Town Model, Regenerative Commitment, Scale Ladder
- `NYX Photos` (`12caZOWVdGzTt9eQ8LUTTsLHdGT09YUwZ`) — real Canon DSLR & DJI drone photography
- `JP - Photo` (`1StOxEApAze-zS7r8xZ_qyyQasmEfSJej`) — real room-by-room photos
- `Trishula Renders.zip` (`1GRml9O_m1froiYb7P2hSoN3lFpLrZtxz`) — real Bio Arc architectural renders

> **Important gap to note:** The private GitHub vault `edwardblair5/brain` was not accessible from this session's GitHub OAuth scope (`HTTP 403`). Any agent with access to `edwardblair5/brain` should check for newer updates (e.g., final room counts, confirmed Telegram/WhatsApp contact handles, or updated launch dates) and reconcile `data.js`.

---

## 6. Asset Manifest (30 WebP Images in `assets/images/`)

### Real Drone & DSLR Property Photos (`NYX Photos` in Drive)
- `hero-aerial.webp` ← `DJI_0715.jpg`
- `hero-facade.webp` ← `DJI_0730.jpg`
- `hero-horizon.webp` ← `PHOTO-2025-08-15-12-58-43.jpg`
- `map-topdown.webp` ← `DJI_0756.jpg` (used as clickable aerial map base)
- `pool-drone.webp` ← `DJI_0731.jpg`
- `pool-editorial.webp` ← `Pool.jpg`
- `jungle-paths.webp` ← `DJI_0754.jpg`
- `coconest.webp` ← `COCONEST .jpg`
- `meditation-deck.webp` ← `2C3A9407.jpg`
- `music-session.webp` ← `2C3A7100.jpg`
- `gathering-art.webp` ← `2C3A6610.jpg`
- `culinary-nourish.webp` ← `2C3A7059.jpg`

### Real Room & Studio Photos (`JP - Photo` in Drive — pre-2026-renovation baseline)
- `music-studio.webp` ← `Music Studio/Screen Shot 2024-12-18 at 17.42.32.png`
- `suite-presidential.webp` / `suite-presidential-2.webp` ← `Presidential Suite/Pres Suite2.png`, `Pres Suite1.png`
- `suite-sunroom.webp` ← `Sun Room/Sun Room-1.png`
- `suite-river1.webp` / `suite-river2.webp` ← `River Room 1/RR1-1.png`, `River Room 2/RR2-1.png`
- `suite-moon.webp` ← `Moon Room/...JPG`
- `suite-cave.webp` ← `Cave Room 1/IMG_1194.JPG`
- `villa-d.webp` ← `Villa D/WhatsApp Image 2026-08-04...jpeg`
- `wooden-lofts.webp` / `wooden-lofts-interior.webp` ← `Wooden Lofts/...JPG`

### Real Architectural Renders (`Trishula Renders.zip` in Drive)
- `trishula-twilight.webp` ← `Feb 27 2025 5.png`
- `trishula-day.webp` ← `IMG_1012.PNG`
- `trishula-aerial.webp` ← `IMG_1017.PNG`
- `trishula-interior.webp` ← `march 2 Main Space Interior 2.png`
- `trishula-bath.webp` ← `trishula bathroom 2.png`

### AI-Generated Editorial Placeholders (Replace once post-renovation photo shoot is complete)
- `waterfall-cave.webp` — Drive `Waterfall` & `Meditation Cave` folders were empty at build time
- `sauna-plunge.webp` — Drive `Sauna` & `Ice Bath` folders were empty at build time

---

## 7. Recommended Next Steps for Another Agent

1. **Reconcile with `edwardblair5/brain`**: Pull any newer copy, pricing, capacity, or launch-date changes stored only in the GitHub vault.
2. **Wire Direct Contact Channels**: Add Edward's real Telegram (`https://t.me/...`), WhatsApp (`https://wa.me/...`), and email/webhook endpoint to `#inquiry-form` in `app.js` so inquiries send directly instead of copy-to-clipboard only.
3. **Swap Post-Renovation Photography**: Once the Jan/Feb 2027 photo shoot finishes, replace `waterfall-cave.webp`, `sauna-plunge.webp`, and the pre-renovation room photos (`suite-*.webp`) with final limewash & chocolate-gold shots.
4. **Custom Domain + Analytics**: Add a `CNAME` file to `edwardblair5/jungle-palace` for custom domain hosting and add lightweight privacy-friendly analytics (e.g., Plausible/PostHog).
5. **Russian (`RU`) Language Toggle (Optional for ICP-1)**: Add a `EN / RU` switcher on `window.KARANA_DATA` for Russian-speaking crypto & tech founders.
