# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

Static personal portfolio website for Paul Piotrowski, showcasing projects, experience, education, and skills. Built with vanilla HTML, CSS and JavaScript — no build process, no framework, no Tailwind.

The look is "Arcade Lite": a calm, readable layout (IBM Plex type, hairline dividers, one pink accent) in a dark theme by default, keeping three arcade touches — the PAUL_P pixel wordmark, the "High scores" table, and mono-capital tabs. It comes from the Paul Piotrowski design system (direction D).

## Development Workflow

This is a **static site** with no build tools or package managers.

**To view/test changes:**
```bash
python -m http.server 8080   # then open http://localhost:8080/
```
Opening `index.html` directly also works.

**To deploy:**
- The site is deployed on Vercel
- Push changes to the `master` branch to trigger automatic deployment

## Architecture

### File Structure
- **index.html** - Page structure and all static copy (with `data-i18n` keys)
- **styles.css** - Design tokens (colours per theme, spacing, radii, fonts), type styles and every component style
- **script.js** - Projects data, translations, rendering (high scores, tabs, project cards), theme, language, menu, contact form
- **assets/thumbs/** - 16:9 project screenshots
- **Paul_Piotrowski_Resume.pdf** - Downloadable resume
- **links/index.html** - Link-in-bio page served at `/links` (self-contained, not touched by the main site's styles). Uses Paul's own LinkStack theme "Arcade" (https://github.com/PaulPio/LinkstackArcadeTheme, GPLv3): pixel starfield, CRT scanlines, neon buttons, score HUD, 8-bit click sound and a Konami-code turbo mode. Fonts are self-hosted in `links/fonts/` (OFL). To add a link, copy a `<div class="button-entrance">` line, give its `<a>` a unique `data-link` name and bump its `--delay`.

### Key Architectural Patterns

**1. Multi-Language Support**
- Three languages: English (en), Spanish (es), Portuguese (pt)
- All UI strings live in the `translations` object in script.js; every key must exist in all three
- `data-i18n` sets text, `data-i18n-placeholder` sets placeholders, `data-i18n-aria` sets `aria-label`
- Project text (title, summary, description, award, prize, event) is `{ en, es, pt }` inside each project
- The chosen language is stored in `localStorage.lang` and sets `<html lang>`

**2. Projects, split by category**
- `projects` array in script.js; `CATEGORIES` sets the tab order: `hackathon`, `personal`, `community` (open source & clubs), `class`
- Tabs render into `#project-tabs` with counts; cards render into `#projects-container`
- Projects with an `award` also appear in the "High scores" table (`#scores-body`)
- Within a category: placed projects first, then newest

**3. Theme System**
- Dark is the default; light is the alternate. Tokens for both are at the top of styles.css (`:root, [data-theme="dark"]` and `[data-theme="light"]`)
- An inline script in `<head>` applies `localStorage.theme` before first paint
- Every `[data-theme-toggle]` button switches theme and shows the theme it switches to

**4. Arcade background (shared with /links)**
- The same pixel starfield as `/links` (`.arcade-bg` with `.stars-1` / `.stars-2` in index.html), the neon stripe along the top (`body::before`) and the CRT scanlines + vignette (`body::after`), all in the "Arcade background" block of styles.css
- The star positions and neon colours are copied from `links/index.html`; if one changes, change both
- Light theme: fainter stars, no CRT overlay. `prefers-reduced-motion` stops the stars

## Common Modifications

### Adding a New Project
1. Add an object to `projects` in script.js, in its category's block
2. Fields: `id`, `category`, `year`, `title`, `summary` (one sentence, ≤ ~120 chars, en/es/pt), `description` (long version, en/es/pt), `tags` (first three show), `links` (`{ kind: "demo" | "code" | "devpost" | "pr" | "repo", url }`)
3. Optional: `event` (where it was built), `award` + `prize` (shows the yellow badge and a High scores row), `image` (16:9 screenshot in `assets/thumbs/`; omit it for the dot-grid blank state). See Thumbnails in AGENTS.md
4. No emoji in copy — the award goes in `award`, not "🏆" in the text

### Adding Translations
1. Add the key to all three language objects in `translations` (en, es, pt)
2. Add `data-i18n="your_key"` (or `-placeholder` / `-aria`) to the element
3. Applied on load and on every language change

### Contact Form
- Uses Formspree (action URL on `#contact-form` in index.html)
- Submission and the translated status messages are handled in `initContactForm()`

## Important Implementation Notes

**Styles**
- Use the tokens (`var(--accent)`, `var(--space-6)`, …) — never raw hex values in components (the arcade background's neon star colours are the one deliberate exception)
- Text styles are classes: `.display .title .heading .lead .body .small .label .meta .wordmark`; put one beside a `pp-` layout class
- `accent` is the only action colour; `marker` (yellow) is for award badges only
- Fonts: IBM Plex Sans and Plex Mono, Press Start 2P for the wordmark only (Google Fonts)

**Third-Party Services**
- Vercel Web Analytics script included on `/` and `/links` for page views. It only records data once Web Analytics is enabled in the Vercel dashboard (project `personal-website` → Analytics). `/links` also sends `link_click` custom events, which Vercel only stores on the Pro plan. Locally the script 404s; that is expected
- Formspree for contact form submissions

**Image Handling**
- Thumbnails fall back to the blank state if they fail to load (`thumbFallback`)
- Thumbnails use `loading="lazy"`

**Responsive Design**
- Breakpoints: 1023px (cards 3 → 2 columns), 860px (nav moves into the menu), 639px (one column, smaller headline, high scores stack)
- Must work from 320px to 2560px+ without horizontal scroll

## Color Scheme

Defined as tokens in styles.css:

| Token | Dark (default) | Light |
| --- | --- | --- |
| `paper` (background) | #0c0c12 | #fafaf8 |
| `ink` (text) | #ececf2 | #15151a |
| `ink-muted` | #a2a2b4 | #5a5a66 |
| `accent` (links, active, primary button) | #ff5c9d | #c2185b |
| `marker` (award badge) | #ffe600 | #ffe600 |

## Git Workflow

**Main branch:** `master`
- All production code on master
- Direct commits acceptable (personal project)
- Vercel auto-deploys from master

**Making changes:**
- Test locally (see above)
- Commit with descriptive messages
- Push to trigger deployment
