# AGENTS.md

This file provides guidance to AI agents when working with code in this repository.

## Project overview
- Static personal portfolio site for Paul Piotrowski, "Arcade Lite" style: readable IBM Plex layout, dark by default, with a PAUL_P pixel wordmark, a "High scores" table and mono tabs as the arcade nods.
- Plain HTML + CSS + JavaScript (no Node package manager, bundler, framework or compile step).
- Deploy target is Vercel, with production updates triggered by pushes to `master`.

## Commands used in this codebase
There is no build, lint, or automated test pipeline configured in this repo.

### Run locally
- `python -m http.server 8080`, then open `http://localhost:8080/`
- Windows quick open: `start index.html`

### Build / Lint / Tests
- None configured in-repo. Validation is visual in the browser: check dark and light themes, EN/ES/PT, and widths from 320px up.

## Architecture
### 1) Page shell in `index.html`
- Sections in order: header, hero, high scores, work (`#work`), experience (`#experience`), about (`#about`), education (`#education`), contact (`#contact`), footer.
- Hooks consumed by JavaScript:
  - `#scores-body`, `#project-tabs`, `#projects-container`, `#projects-count`
  - `data-i18n`, `data-i18n-placeholder`, `data-i18n-aria` for translated text
  - `#lang-selector`, `[data-lang]`, `[data-theme-toggle]`, `#menu-button` / `#mobile-menu`, `#contact-form` / `#form-status`

### 2) Styles in `styles.css`
- Tokens first (dark default, `[data-theme="light"]` alternate), then type-style classes, then `pp-` components, then the arcade background, then breakpoints (1023 / 860 / 639 / 359px).
- Arcade background: the `/links` pixel starfield (`.arcade-bg`), neon top stripe (`body::before`) and CRT scanlines + vignette (`body::after`). Star positions and colours are copied from `links/index.html`; keep the two in sync. Light theme shows fainter stars and no CRT overlay.
- Use tokens, never raw colours, in new rules.

### 3) Behavior and data in `script.js`
- `projects[]`: project content (see "Adding or editing projects")
- `CATEGORIES`: tab order — `hackathon`, `personal`, `community` (open source & clubs), `class`
- `translations`: EN / ES / PT UI copy
- State: `currentLang` (stored in `localStorage.lang`), `currentCategory`; theme in `localStorage.theme`

### 4) Links page `links/index.html`
- Standalone link-in-bio page at `/links` using the "Arcade" LinkStack theme (https://github.com/PaulPio/LinkstackArcadeTheme). Own inline CSS/JS and self-hosted pixel fonts in `links/fonts/`. Independent of `styles.css` — do not change it as part of main-site work.
- Buttons carry `data-link` names used for Vercel Web Analytics `link_click` events.

### 5) Thumbnails
- Every thumbnail is a 16:9 frame (`.pp-thumb`: hairline border, rounded corners, `object-position: top`, a faint scanline only on hover). Crop new images to 16:9 (ideally ≥1200×675).
- Deployed sites: use landing-page screenshots in `assets/thumbs/`
- No live landing page: GitHub repo OG preview is OK
- No screenshot at all: omit `image` and the card shows the project name over a dot grid. The same blank state replaces any image that fails to load.
- `utilities.png`, `iot.png` and `handoff.png` are low resolution; replace them when better captures exist.

## Change guidance
### Adding or editing projects
- Add to `projects[]` in `script.js` inside its category block; placed projects first, then newest.
- Required: `id`, `category`, `year`, `title` / `summary` / `description` in `en` / `es` / `pt`, `tags`, `links` (`kind`: `demo` | `code` | `devpost` | `pr` | `repo`).
- Optional: `event`, `award` + `prize` (badge + High scores row), `image`.
- `summary` is one sentence (~120 chars): what it does, then the proof. No emoji.

### Updating translated UI copy
- Add/update keys across all three language objects in `translations`.
- Match `data-i18n` attributes in `index.html`.

### Experience
- Experience HTML lives in `index.html`; copy strings live in `translations` (`script.js`). Up to three bullets per role, verb first.

## Constraints
- Keep the site no-build static unless tooling is intentionally introduced.
- Quote `profile pic.jpg` in shell commands (space in filename).
- Vercel deploys from `master`.

See `CLAUDE.md` for the colour tokens and additional modification guides.
