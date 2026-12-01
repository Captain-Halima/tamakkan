# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project

A single-page personal portfolio for Salem Al-Rishi, a beginner learning HTML and CSS in a web development course. It is a static site: `index.html` plus `style.css` plus `images/`. There is no build step, package manager, linter, tests, or JavaScript. To preview it, open `index.html` in a browser.

- **Git and GitHub:** public repo `alryshysalm573-lgtm/portfolio`.
  - `main` holds the Day 1 site, plus `REVIEW.md` and the case-study skill.
  - `hero-v2` adds `hero-v2.html` and `hero-v2.css`, the rebuilt hero. It has PR #1 open.
- **Live site:** GitHub Pages serves the `hero-v2` branch at https://alryshysalm573-lgtm.github.io/portfolio/ (the new hero is at `hero-v2.html`). A push to `hero-v2` goes live in about a minute.
- **Tool paths:** if `git` or `gh` is not on PATH in a session, use `C:\Program Files\Git\cmd\git.exe` and `C:\Program Files\GitHub CLI\gh.exe`. Pushes from inside Claude Code need `GCM_INTERACTIVE=always`, or `gh` login, to authenticate.
- **Course submissions** go to the trainer's repo `mosabsomaer/tamakkan` through the fork in `Desktop\tamakkan\course`, using the `tamakkan-submit` skill, not to this repo.

## Commands I use in this project

- `/code-review`: reviews my changes for bugs before I commit. On Day 2 it found that the sticky nav hid section headings and that the gallery comment could leak text onto the page.
- `/security-review`: checks for security problems before publishing. It needs a git repo. On Day 2 the manual check found no issues, and the photo had no GPS data.
- `/init`: wrote this `CLAUDE.md` from the code. Rerun it, or edit this file, when the structure changes.

## What this portfolio must prove

Every change to the site should support at least one of these. Details and the three reference sites are in `REFERENCES.md`.
1. **A youth trainer with real experience:** honest numbers (200+ trained, 150 reached) and real organisations.
2. **Can actually build websites:** a live site, with the code open on GitHub.
3. **Learns fast and finishes what he starts:** course projects are added one after another.

References: celinelkw.com (hand-drawn style), joshwcomeau.com (playful but clear, a teacher who builds for the web), bruno-simon.com (memorable interaction, a long-term goal).

## Working with the owner

- The owner writes in Arabic (Libyan/Gulf dialect). Reply in Arabic. Page content stays in English.
- Code comments are in Arabic, with section banners like `<!-- ===== الخبرات ===== -->` and `/* ===== المهارات ===== */`. Keep that style for new sections.
- Prefer pure HTML/CSS solutions, because that is what the owner is learning. If JavaScript is truly needed, offer it as an option and explain it line by line, and don't add it silently.
- Keep code beginner-readable: plain class names, no frameworks or CSS preprocessors.

## Architecture and conventions

- **Design tokens:** all colors and fonts are CSS variables in `:root` at the top of `style.css`. Reuse them rather than hard-coding values. The visual language is hand-drawn: `Caveat Brush` for headings/accents, `DM Sans` for body text, 2px `--ink` borders, and offset solid shadows (`box-shadow: Npx Npx 0 var(--blue)`).
- **Contrast:** dark sections (`.hero`, `.section-blue`) use `--blue-dark` as background, not `--blue`, because yellow/cream text on `--blue` fails WCAG contrast. Keep `--blue` for accents on cream backgrounds.
- **Hero:** a single column with a big "PORT / FOLIO" title (the O's are `.big-o`, and a `.sr-only` span holds the name for screen readers/SEO), followed by roles, a one-line intro, stats and buttons. An avatar drawing with handwritten notes was tried and removed at the owner's request. Don't re-add it unless asked. On the `hero-v2` branch, `hero-v2.html` has a two-column hero on `--blue` (`#1E7BA6`): the photo in a cream circle, with 3 handwritten notes and arrows. All its text is WCAG "large text" so cream passes at 4.39:1, and yellow is used only as a button background. Its CSS lives only in `hero-v2.css`.
- **Section pattern:** `<section id="..." class="section [section-blue | section-cream-dark]">` wrapping a `.container`. Nav links in the header point at these ids.
- **Sticky nav coupling:** `.nav` is `position: sticky`, so `html { scroll-padding-top }` offsets anchor jumps: 80px on desktop, 110px on mobile, where the nav wraps to two rows. If the nav height changes, update both values. `id="top"` is on `<body>`, and both the nav name and the fixed `.to-top` button link to it.
- **Responsive:** a single `@media (max-width: 760px)` block at the end of `style.css` holds all mobile overrides. Add new mobile rules there rather than creating new breakpoints.
- **Fixed back-to-top button** (`.to-top`): `z-index: 20` keeps it above the nav (`z-index: 10`). The mobile `footer { padding-bottom: 80px }` exists so the button doesn't cover the footer text.
- **Gallery section** is intentionally commented out in `index.html` until the owner adds photos. The Arabic instructions above it explain how to enable it, by deleting the two marker lines "بداية التعليق" and "نهاية التعليق". Don't remove it.
- **Experience timeline** (`ol.timeline`) is ordered newest to oldest by start date.

## Images

- Give each `<img>` `width`/`height` attributes that match the real pixel size. The global `img { height: auto }` keeps them responsive.
- Before adding photos, check them for EXIF GPS/location data, because this is a public personal site.
