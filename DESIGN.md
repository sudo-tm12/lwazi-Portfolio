# DESIGN.md — Lwazi Vaseline Portfolio Website

> Visual design system and UI specification for the portfolio site.
> Content comes from **KNOWLEDGE_BASE.md**; requirements come from **PRD.md**;
> build/architecture notes are in **CLAUDE.md**. This file defines how it *looks*.

---

## 1. Design Principles

1. **Trust first.** The visitor is often stressed (broken device, security worry).
   The design should feel calm, competent, and reassuring — clean whitespace,
   steady blues, no clutter.
2. **Credibility on display.** Certifications and testimonials are hero elements,
   not footnotes.
3. **Clarity over cleverness.** Jargon-free copy, obvious navigation, one clear
   action per section.
4. **Fast & lightweight.** Static HTML/CSS/JS, no heavy frameworks. Should load
   instantly on mobile data.
5. **Accessible by default.** WCAG 2.1 AA: sufficient contrast, keyboard nav,
   semantic HTML, alt text, reduced-motion support.

**Overall vibe:** Professional, modern, tech-forward but approachable — think
"trusted local IT pro who clearly knows security," not "flashy agency."

---

## 2. Color System

Defined as CSS custom properties. Light mode is primary; dark mode is a bonus
(see §2.3). All pairings below meet WCAG AA contrast.

### 2.1 Palette (Light Mode)

| Token | Hex | Usage |
|---|---|---|
| `--color-primary` | `#1E3A8A` | Primary brand (deep tech blue) — headings accents, primary buttons |
| `--color-primary-hover` | `#1B3379` | Button hover/active |
| `--color-accent` | `#06B6D4` | Cyan accent — links, highlights, icon strokes, focus rings |
| `--color-accent-soft` | `#CFFAFE` | Soft accent backgrounds (badges, chips) |
| `--color-bg` | `#F8FAFC` | Page background |
| `--color-surface` | `#FFFFFF` | Cards, header, elevated surfaces |
| `--color-surface-alt` | `#F1F5F9` | Alternating section backgrounds |
| `--color-text` | `#0F172A` | Primary text (slate 900) |
| `--color-text-muted` | `#475569` | Secondary text (slate 600) |
| `--color-border` | `#E2E8F0` | Card borders, dividers |
| `--color-success` | `#16A34A` | "Earned" cert checks, positive states |
| `--color-warning` | `#D97706` | Notices |
| `--color-focus` | `#06B6D4` | Focus outline (accent) |

### 2.2 Gradients / Effects
- **Hero background:** subtle gradient `linear-gradient(135deg, #1E3A8A 0%, #0F172A 100%)`
  with optional faint dot-grid or circuit-line texture at ~5% opacity.
- **Card shadow (resting):** `0 1px 3px rgba(15, 23, 42, 0.08)`
- **Card shadow (hover):** `0 8px 24px rgba(15, 23, 42, 0.12)`
- Keep effects restrained — one accent gradient, soft shadows, nothing neon.

### 2.3 Dark Mode (optional, via `prefers-color-scheme` + toggle)

| Token | Hex |
|---|---|
| `--color-bg` | `#0F172A` |
| `--color-surface` | `#1E293B` |
| `--color-surface-alt` | `#162032` |
| `--color-text` | `#F1F5F9` |
| `--color-text-muted` | `#94A3B8` |
| `--color-border` | `#334155` |
| `--color-primary` | `#3B82F6` (lightened for contrast on dark) |
| `--color-accent` | `#22D3EE` |

---

## 3. Typography

**Font family:** `Inter` (via Google Fonts or self-hosted), fallback to system stack:
`-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif`.
Optional display font for the hero H1: keep Inter (weight 800) for consistency.

**Type scale** (fluid via `clamp()` where noted):

| Element | Size | Weight | Line height | Notes |
|---|---|---|---|---|
| Hero H1 | `clamp(2.25rem, 5vw, 3.5rem)` | 800 | 1.1 | Tight, bold |
| H2 (section) | `clamp(1.75rem, 3.5vw, 2.5rem)` | 700 | 1.2 | |
| H3 (card title) | `1.25rem` | 600 | 1.3 | |
| Body | `1rem` (16px) | 400 | 1.6 | Comfortable reading |
| Body large (lead) | `1.125rem` | 400 | 1.6 | Intro paragraphs |
| Small / meta | `0.875rem` | 500 | 1.4 | Labels, captions |
| Button | `1rem` | 600 | 1 | |
| Eyebrow/overline | `0.8125rem` | 700 | 1 | Uppercase, letter-spacing 0.08em, accent color |

**Rules:** Max line length ~65–75ch for body text. Headings in `--color-text` or
white on dark hero. Never justify text.

---

## 4. Spacing, Layout & Grid

- **Spacing scale (rem):** `0.25 · 0.5 · 0.75 · 1 · 1.5 · 2 · 3 · 4 · 6 · 8`
  (use as `--space-1` … `--space-12`). Base unit 4px.
- **Container:** max-width `1120px`, centered, side padding `1.5rem` (mobile) →
  `2rem` (desktop).
- **Section vertical rhythm:** `4rem` mobile / `6rem` desktop top & bottom padding.
- **Grid:** CSS Grid / Flexbox. Service cards: `repeat(auto-fit, minmax(280px, 1fr))`.
- **Breakpoints:**
  - Mobile: base (< 640px)
  - `sm` 640px · `md` 768px · `lg` 1024px · `xl` 1280px
- Mobile-first: write base styles for mobile, layer `min-width` media queries up.

---

## 5. Components

### 5.1 Header / Navigation
- Sticky top bar, `--color-surface`, subtle bottom border, slight shadow on scroll.
- Left: logo/monogram "LV" + name "Lwazi Vaseline".
- Right (desktop): anchor links — About · Services · Certifications · Testimonials ·
  Contact — plus a primary "Get Help" button (accent/primary).
- Mobile: hamburger → full-screen or slide-down menu. Trap focus when open;
  close on `Esc` and on link click.

### 5.2 Hero
- Dark gradient background (§2.2), white text.
- Eyebrow ("CompTIA-Certified IT Specialist"), H1 (name + value prop),
  lead paragraph (short bio), two CTAs: primary "Book a Free Consultation" +
  secondary/ghost "View Services".
- Trust row beneath CTAs: four cert badges (A+, Tech+, Network+, Security+) as chips.
- Optional: professional headshot (rounded) or an abstract security/network graphic
  on the right at `lg+`. Use a placeholder image with descriptive alt until real photo.

### 5.3 Certification Badges
- Chip/pill or small card: cert name, "CompTIA", green ✓ "Earned", and (when
  available) a link to the Credly badge. Icon: shield or certificate.
- Grid of 4. On hover, subtle lift. Each links out to verification when URL exists.

### 5.4 Service Card
- Surface card, border, resting shadow; hover lift + accent top-border or icon tint.
- Contents: icon (line icon), H3 title, 1–2 line description, optional "Learn more".
- Icons: use an open line-icon set (e.g. Lucide/Feather) as inline SVG. Suggested:
  wrench (repair), shield (security), refresh/cpu (OS), wifi (networking),
  hard-drive (backup), monitor/headset (remote), message-circle (consulting).

### 5.5 Testimonial Card
- Quote text (body large), star row (accent/gold), client name + service + date.
- 3-up on desktop, carousel or stacked on mobile.
- Mark clearly in code comments that current entries are SAMPLE data.

### 5.6 Case Study Block
- Alternating two-column (text / visual) or stacked cards.
- Structure: title, "The problem", "What I did", "The result", cert/skill tags.

### 5.7 Buttons
- **Primary:** `--color-primary` bg, white text, radius `0.5rem`, padding `0.75rem 1.5rem`,
  hover → `--color-primary-hover`, focus-visible ring in `--color-accent`.
- **Accent:** `--color-accent` bg for high-emphasis CTAs (e.g. hero).
- **Ghost/secondary:** transparent bg, `1px` border `--color-border` (or white on hero),
  text in primary/white.
- Min tap target 44×44px. Never rely on color alone — include clear labels.

### 5.8 Contact Section / Form
- Two-column at `lg`: left = contact details (email, phone, WhatsApp, service area,
  hours, response time) + social links; right = contact form.
- Form fields: Name, Email, Phone (optional), Service needed (select), Message,
  Submit ("Send Message"). Client-side validation with visible error text.
- **No backend by default** — wire the form to a service like Formspree/Netlify Forms
  (a placeholder `action` + note in code). Include a `mailto:` fallback.
- Honeypot field + basic validation to reduce spam.

### 5.9 Footer
- `--color-text`/dark bg, muted text: name, tagline, quick links, copyright year,
  small "Certified: A+ · Tech+ · Network+ · Security+" line, social icons.

---

## 6. Iconography & Imagery
- **Icons:** inline SVG line icons (Lucide/Feather style), `--color-accent` or
  `currentColor` stroke, 1.75–2px stroke width, 24px default.
- **Images:** use tasteful placeholders (e.g. a rounded headshot placeholder, an
  abstract network/security illustration). Always meaningful `alt`; decorative
  images get `alt=""`. Lazy-load below-the-fold images.
- **Logo:** simple "LV" monogram in primary/accent; can be pure CSS/SVG text mark
  to start.

---

## 7. Motion & Interaction
- Subtle only: fade/slide-up on scroll (IntersectionObserver), 150–250ms ease-out
  transitions on hover/focus.
- **Respect `prefers-reduced-motion: reduce`** — disable non-essential animation.
- Smooth-scroll for in-page anchor nav (with reduced-motion fallback to instant).
- Hover states on all interactive elements; visible `:focus-visible` outline everywhere.

---

## 8. Accessibility Checklist (AA)
- Semantic landmarks: `<header> <nav> <main> <section> <footer>`, one `<h1>`.
- Color contrast ≥ 4.5:1 (text), ≥ 3:1 (large text/UI). Verify all tokens.
- Full keyboard operability; logical tab order; skip-to-content link.
- Focus visible on every interactive element.
- Form inputs have associated `<label>`s; errors announced (aria-live).
- Alt text on informative images; `aria-hidden` on decorative icons.
- Respect reduced motion; no auto-playing motion that can't be paused.
- Mobile menu is accessible (aria-expanded, focus management).

---

## 9. Responsive Behavior Summary
| Section | Mobile | Desktop |
|---|---|---|
| Nav | Hamburger menu | Inline links + CTA |
| Hero | Stacked, centered, image below | Two-column, image right |
| Services | 1 column | 2–3 columns (auto-fit) |
| Certifications | 2×2 grid | 4 across |
| Testimonials | Stacked / swipe | 3 across |
| Case studies | Stacked | Alternating 2-col |
| Contact | Stacked | 2-col (info + form) |

---

## 10. Section-by-Section Page Order
1. Header (sticky)
2. Hero (+ cert trust row)
3. About / Professional summary
4. Services (featured 6, link to all)
5. Certifications
6. Skills (grouped chips or columns)
7. Testimonials (SAMPLE)
8. Case Studies (SAMPLE, optional)
9. Pricing / How It Works (or "Contact for a quote")
10. Contact (details + form)
11. Footer

---

## 11. Deliverable File Structure (target)
```
/ (project root)
├─ index.html
├─ /assets
│  ├─ /css/styles.css        # design tokens + components
│  ├─ /js/main.js            # nav toggle, scroll animations, form validation
│  └─ /img/                  # headshot placeholder, og-image, favicon
├─ favicon.ico / site.webmanifest
├─ robots.txt / sitemap.xml
└─ (docs: KNOWLEDGE_BASE.md, DESIGN.md, PRD.md, CLAUDE.md)
```

---

## 12. SEO & Meta (design-adjacent)
- `<title>`: "Lwazi Vaseline — IT Support & Cybersecurity Specialist"
- Meta description from the short bio.
- Open Graph + Twitter card tags with an OG image (1200×630) using brand colors.
- `LocalBusiness` / `ProfessionalService` JSON-LD structured data (name, services,
  area served, contact) — helps local search.
- Descriptive alt text, semantic headings, fast load = baseline technical SEO.

---

*Design tokens here are the contract. If a color/spacing value is needed in code,
it should reference these tokens, not hard-coded one-offs.*
