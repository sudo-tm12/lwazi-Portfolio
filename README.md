# Lwazi Vaseline — IT Support & Cybersecurity Portfolio

A fast, accessible, cinematic single-page portfolio website for **Lwazi Vaseline**,
a CompTIA-certified IT Support Specialist & Cybersecurity Technician (A+, Tech+,
Network+, Security+). Built to land freelance clients, support a job hunt, and
establish an online presence.

**Tech:** plain HTML + CSS + vanilla JavaScript — no frameworks, no build step.
Deployable free to GitHub Pages, Netlify, or any static host.

---

## ✨ Features

- **Cinematic dark design** — image-driven hero + feature bands, cyan/indigo gradient accents, glass surfaces.
- **Rich, reduced-motion-safe interactions** — parallax, scroll-reveal, animated counters, pointer spotlight, marquee, scroll-progress bar.
- **Fully responsive** — mobile, tablet, desktop.
- **Accessible (WCAG 2.1 AA target)** — semantic HTML, keyboard nav, focus states, skip link, `prefers-reduced-motion` support.
- **SEO-ready** — meta tags, Open Graph, `ProfessionalService` JSON-LD.
- **Optional hero video** — drop `assets/video/hero.mp4` and it auto-plays (image fallback otherwise).

## 🗂️ Structure

```
index.html                 # the site
assets/css/styles.css      # design system + components
assets/js/main.js          # interactions
assets/img/                # imagery (hero, security, cta, network) + favicon
assets/video/              # optional hero.mp4
KNOWLEDGE_BASE.md          # single source of truth for all content
DESIGN.md                  # visual design system spec
PRD.md                     # product requirements
ASSET_GUIDE.md             # image/video prompts + drop-in guide
CLAUDE.md                  # build/working guidance
```

## 🚀 Run locally

Open `index.html` directly, or serve statically:

```bash
python -m http.server 8000
# then visit http://localhost:8000
```

## 🌐 Deploy (GitHub Pages)

1. Push to GitHub (done).
2. Repo **Settings → Pages → Build and deployment → Source: Deploy from a branch**.
3. Select branch `main`, folder `/ (root)`, save.
4. Site goes live at `https://<username>.github.io/lwazi-Portfolio/`.

## ⚠️ Before going live

This build contains clearly-marked **`(SAMPLE)`** placeholder data. Replace before launch:

- [ ] Real contact details (email, phone, location) — search `(SAMPLE)` in `KNOWLEDGE_BASE.md` and `index.html`
- [ ] Real certification dates + Credly badge links
- [ ] Real testimonials (currently sample) & case studies
- [ ] Connect the contact form to a handler (Formspree/Netlify) — replace `your-form-id` in `index.html`
- [ ] Swap temporary images for final ones (see `ASSET_GUIDE.md`)
- [ ] Add a real headshot

Full launch checklist in [`PRD.md`](PRD.md) §12.

---

*Images are temporary, license-free photos from [Unsplash](https://unsplash.com).
Replace per `ASSET_GUIDE.md`.*
