# PRD.md — Lwazi Vaseline Portfolio Website

**Product Requirements Document**
Version 1.0 · Last updated 2026-07-19

> Companion docs: content in `KNOWLEDGE_BASE.md`, visual system in `DESIGN.md`,
> build guidance in `CLAUDE.md`.

---

## 1. Overview

A single-page marketing/portfolio website for **Lwazi Vaseline**, an independent
CompTIA-certified IT Support Specialist & Cybersecurity Technician. The site
presents who he is, proves his credentials, lists the services he offers, and makes
it effortless for prospective clients to contact and hire him.

## 2. Problem Statement

Lwazi has strong, credible qualifications (CompTIA A+, Tech+, Network+, Security+)
and offers valuable IT services, but has **no online presence**. Potential clients
and employers can't find, evaluate, or contact him. Without a professional web
presence he loses credibility and leads to competitors who are easier to find.

## 3. Goals & Success Metrics

### Primary goals
1. Establish a credible, professional online presence.
2. Generate freelance/gig leads (contact form submissions, calls, emails).
3. Support a job hunt by doubling as a professional profile.

### Success metrics (post-launch)
- Site is live, responsive, and loads in < 2s on mobile.
- Contact form works and delivers inquiries.
- Lighthouse scores ≥ 90 (Performance, Accessibility, Best Practices, SEO).
- Measurable inquiries per month (via form/calls) — target `[set with Lwazi]`.
- Discoverable via Google for his name + local IT support terms.

### Non-goals (v1)
- No e-commerce/online payments.
- No client login/portal or ticketing system.
- No blog/CMS (may come later).
- No backend application or database.

## 4. Target Users / Personas

1. **Stressed home user** — "My laptop has a virus / my Wi-Fi is down." Wants fast,
   trustworthy, jargon-free help. Needs to quickly see *what he fixes* and *how to
   reach him*.
2. **Small business owner** — 1–20 people, no IT staff. Wants reliability, security,
   and someone dependable. Cares about credentials and testimonials.
3. **Hiring manager / recruiter** — Evaluating Lwazi for a role. Wants to verify
   certifications, skills, and professionalism at a glance.
4. **Referred prospect** — Heard about him word-of-mouth; visiting to confirm
   legitimacy before calling.

## 5. User Stories

- As a visitor, I want to immediately understand who Lwazi is and what he does, so
  I can decide if he can help me.
- As a stressed user, I want an obvious way to contact him, so I can get help fast.
- As a small-business owner, I want to see his certifications and reviews, so I can
  trust him with my systems.
- As a recruiter, I want to verify his CompTIA certs, so I can validate his profile.
- As a mobile user, I want the site to work perfectly on my phone, so I can browse
  and contact him on the go.
- As a keyboard/screen-reader user, I want the site to be fully accessible, so I can
  use it without barriers.

## 6. Scope & Features (v1)

### 6.1 Must-have (P0)
| # | Feature | Description | Acceptance criteria |
|---|---|---|---|
| P0-1 | Responsive single-page site | Works mobile→desktop | Renders correctly at 375/768/1280px; no horizontal scroll |
| P0-2 | Sticky header + nav | Anchor links + mobile hamburger | Links scroll to sections; menu toggles & is keyboard-accessible |
| P0-3 | Hero section | Name, title, value prop, CTAs, cert trust row | H1 present; two CTAs; 4 cert badges visible |
| P0-4 | About section | Professional summary from KB §1 | Bio text matches KNOWLEDGE_BASE.md |
| P0-5 | Services section | Service cards from KB §3 | ≥6 featured services with icon, title, description |
| P0-6 | Certifications section | A+, Tech+, Network+, Security+ | All 4 shown as "Earned"; badge-link ready |
| P0-7 | Skills section | Grouped skills from KB §5 | Categories rendered as chips/lists |
| P0-8 | Testimonials section | Social proof (SAMPLE) | 3 testimonials; marked SAMPLE in code |
| P0-9 | Contact section | Details + working-ready form | Fields validate; mailto fallback; form action placeholder |
| P0-10 | Footer | Name, links, certs line, copyright | Present with dynamic year |
| P0-11 | Accessibility (AA) | Per DESIGN.md §8 | Keyboard nav, focus visible, semantic HTML, contrast AA |
| P0-12 | SEO/meta basics | Title, description, OG, JSON-LD | Meta tags + LocalBusiness JSON-LD present |

### 6.2 Should-have (P1)
| # | Feature | Description |
|---|---|---|
| P1-1 | Case studies section | 2–3 problem→solution→result stories (SAMPLE) |
| P1-2 | Pricing / "How it works" | Engagement models or "Contact for a quote" |
| P1-3 | Scroll-reveal animations | Subtle, reduced-motion aware |
| P1-4 | Dark mode | `prefers-color-scheme` + manual toggle |
| P1-5 | Favicon + OG image | Brand-colored assets |

### 6.3 Could-have (P2 / later)
- Blog / tips section for SEO.
- Live chat / WhatsApp click-to-chat widget.
- Online booking (Calendly embed).
- Multi-page expansion (dedicated Services page).
- Analytics (privacy-friendly, e.g. Plausible).

## 7. Content Requirements

All copy is sourced from `KNOWLEDGE_BASE.md`. Before public launch:
- Replace **all `(SAMPLE)` values** (contact info, location, cert dates).
- Replace **SAMPLE testimonials & case studies** with real, permissioned ones.
- Add real Credly badge links for each certification.
- Add a real professional headshot (placeholder until then).

## 8. Technical Requirements

- **Stack:** static HTML + CSS + vanilla JS; no build step (see `CLAUDE.md`).
- **Performance:** < 2s load on 4G; optimized/lazy-loaded images; minimal JS.
- **Compatibility:** latest Chrome, Firefox, Safari, Edge; iOS & Android mobile.
- **Accessibility:** WCAG 2.1 AA.
- **SEO:** semantic HTML, meta/OG tags, JSON-LD, sitemap/robots.
- **Hosting:** deployable free to GitHub Pages / Netlify / Vercel (static).
- **Contact form:** third-party form handler (Formspree/Netlify Forms) or `mailto:`
  fallback; no custom backend in v1.
- **Privacy:** no unnecessary tracking; if analytics added, keep privacy-friendly.

## 9. Design Requirements

Full system in `DESIGN.md`. Summary: trustworthy, modern, tech-forward-but-approachable;
deep-blue/cyan palette; Inter typography; clean cards; certifications and testimonials
as hero credibility elements; mobile-first; AA accessible.

## 10. Assumptions & Dependencies

- Lwazi will provide real contact details, cert dates, Credly links, headshot, and
  real testimonials before launch.
- A domain and (optionally) professional email will be registered by Lwazi.
- Form delivery depends on a third-party handler account (free tier fine).

## 11. Risks & Mitigations

| Risk | Mitigation |
|---|---|
| Sample data mistaken for real / shipped live | Clearly mark all SAMPLE data; launch checklist to replace |
| No real testimonials yet | Use clearly-marked samples; prioritize collecting real ones |
| Contact form spam | Honeypot + validation; reputable form handler |
| Overbuilding scope creep | Enforce P0/P1/P2; keep it static per CLAUDE.md |
| Accessibility gaps | Build to DESIGN.md §8; verify with keyboard + Lighthouse |

## 12. Launch Checklist

- [ ] All `(SAMPLE)` content replaced with real info
- [ ] Real testimonials & case studies in place (or samples removed)
- [ ] Credly badge links added and working
- [ ] Real headshot added; images optimized with alt text
- [ ] Contact form connected to a real handler + tested end-to-end
- [ ] Meta/OG/JSON-LD filled with real details; OG image added
- [ ] Favicon + web manifest added
- [ ] Responsive check at 375 / 768 / 1280px
- [ ] Keyboard + screen-reader pass; focus visible; skip link
- [ ] Lighthouse ≥ 90 across the board
- [ ] Custom domain connected; HTTPS enabled
- [ ] `robots.txt` + `sitemap.xml` present; submitted to Google Search Console

## 13. Future Roadmap (post-v1)

1. Collect and publish real testimonials & case studies.
2. Add booking (Calendly) and click-to-chat.
3. Add a tips/blog section for SEO and authority.
4. Set up Google Business Profile + local SEO.
5. Optional analytics to measure inquiries and iterate.

---

*This PRD defines what to build and when it's done. Scope changes should be reflected
here first.*
