# CLAUDE.md

Guidance for Claude Code (and any developer) working in this repository.

## Project

Personal portfolio website for **Lwazi Vaseline**, a CompTIA-certified IT Support
Specialist & Cybersecurity Technician. The site advertises his services, showcases
his certifications, and lets prospective clients contact him. Goals: land freelance
gigs, support a job hunt, and build his online presence.

## Source-of-truth documents (read these first)

| File | What it defines |
|---|---|
| `KNOWLEDGE_BASE.md` | **All content & facts** — bio, certs, services, pricing, testimonials, contact. The single source of truth for copy. |
| `DESIGN.md` | Visual design system — colors, typography, spacing, components, a11y. |
| `PRD.md` | Product requirements — scope, features, user stories, acceptance criteria. |
| `CLAUDE.md` | This file — how to build and work in the repo. |

**Rule:** Content on the site must match `KNOWLEDGE_BASE.md`; styling must follow
`DESIGN.md`; scope must follow `PRD.md`. If something is missing, update the doc
first, then the code.

## Tech stack

- **Plain HTML + CSS + JavaScript.** No frameworks, no build step, no bundler.
- Vanilla ES6+ JS only (no jQuery). Inline SVG for icons.
- Fonts via Google Fonts: **Sora** (display/headings) + **Inter** (body).
- Must run by simply opening `index.html` or serving the folder statically.

### Visual direction (current build)
- **Cinematic dark theme**: near-black backgrounds, high-contrast white type, cyan→indigo
  gradient accents, glass surfaces, subtle glow. Not the earlier light/blue flat look.
- **Image-driven**: full-bleed hero + feature/contact bands use real photography in
  `assets/img/` (`hero.jpg` server room, `security.jpg` circuit board, `network.jpg`,
  `cta.jpg`) — sourced license-free from Unsplash. Each sits behind a gradient scrim.
- **Rich, reduced-motion-safe motion**: parallax on background images, scroll-reveal with
  stagger, animated stat counters, pointer-follow spotlight on cards, marquee strip,
  scroll-progress bar, sticky header state. All gated behind `prefers-reduced-motion`.

### Dev verification
- `.verify.mjs` is a Playwright script (screenshots + console/interaction checks). It needs
  `playwright` installed (`npm i --no-save playwright && npx playwright install chromium`)
  and a local server (`python -m http.server 8000`). It is dev-only, not part of the site.

**Do not** introduce React/Vue/Node build tooling, npm dependencies, or a backend
unless the user explicitly asks. Keep it a static site that deploys to GitHub Pages
/ Netlify / any static host for free.

## Project structure (target)

```
index.html                 # single-page site
assets/css/styles.css      # all styles; design tokens as CSS custom properties
assets/js/main.js          # nav toggle, scroll reveal, form validation, dark-mode toggle
assets/img/                # images (headshot placeholder, og-image, favicon)
KNOWLEDGE_BASE.md DESIGN.md PRD.md CLAUDE.md
```

Single-page site with anchor navigation. If it grows, a separate `services.html`
is acceptable, but start single-page.

## Coding conventions

- **HTML:** semantic5 (`header/nav/main/section/footer`), one `<h1>`, meaningful
  landmarks, descriptive `alt`. Include meta/OG/JSON-LD per `DESIGN.md §12`.
- **CSS:** mobile-first; define all design tokens from `DESIGN.md §2–4` as
  `:root` custom properties and reference them — no hard-coded one-off colors.
  Use CSS Grid/Flexbox. Group by component with clear comment headers.
- **JS:** progressive enhancement — the site must be readable and navigable with
  JS disabled. Keep it dependency-free, small, and commented. Use
  `IntersectionObserver` for scroll reveals and guard all motion behind
  `prefers-reduced-motion`.
- **Accessibility is a requirement, not a nice-to-have** — follow `DESIGN.md §8`.
- Keep code readable and consistent with what's already there; match surrounding
  style, comment density, and naming.

## Placeholder / sample data policy

- All of Lwazi's personal details in `KNOWLEDGE_BASE.md` marked `(SAMPLE)` are
  invented placeholders. When rendering them on the site, keep them believable but
  understand they are **not real** and must be replaced before launch.
- Testimonials and case studies are currently SAMPLE — mark them with an HTML
  comment (`<!-- SAMPLE testimonial — replace before launch -->`) so they're easy
  to find.
- The contact form has **no backend**; wire `action` to a placeholder
  (Formspree/Netlify Forms) and provide a `mailto:` fallback. Never invent a
  working endpoint.

## How to run / verify

- Open `index.html` directly in a browser, **or** serve statically:
  - Python: `python -m http.server 8000` then visit `http://localhost:8000`
- Manual checks before calling a change done:
  - Renders correctly at mobile (~375px), tablet (~768px), desktop (~1280px)
  - Keyboard-only navigation works; focus is visible; skip link works
  - Nav/hamburger, smooth scroll, scroll animations, form validation all function
  - No console errors; images have alt; contrast looks right in light (and dark) mode
- There is no test suite. If asked to "verify," drive the page in a browser and
  observe the above rather than looking for tests.

## Environment notes

- OS: Windows. Shell: PowerShell (primary) or the Bash tool for POSIX scripts.
- Not a git repository yet — do not run git operations unless the user asks (and
  branch/commit/push only on request).

## Out of scope (unless explicitly requested)

- Backends, databases, auth, CMS, e-commerce/payments.
- Build pipelines, TypeScript, CSS frameworks (Tailwind/Bootstrap).
- Blog/CMS functionality, multi-language.

## Definition of done for the website build

Matches `PRD.md` acceptance criteria: all sections from `DESIGN.md §10` present,
content pulled from `KNOWLEDGE_BASE.md`, responsive, accessible (AA), fast, and
deployable as static files with the contact form wired to a placeholder service.
