# ASSET_GUIDE.md — Higgsfield Prompts & Drop-In Guide

> **What this is:** Everything you need to generate the site's imagery/video in
> Higgsfield and drop each file into the right place. Each asset has a **fixed
> filename** — generate it, name it exactly that, and drop it in `assets/img/`
> (or `assets/video/` for videos). The site is already wired to those names.
>
> **How the site behaves right now:** Each image slot shows a labeled placeholder
> (with the expected filename) until you drop the real file in. For the hero, if a
> video file exists it plays; otherwise the image is used.

---

## 🎨 Global style guidance (paste into every prompt)

To keep all assets looking like one cohesive, cinematic set, append this style
line to each prompt (or set it as your Higgsfield style preset):

> **Style:** cinematic, dark, moody, high-contrast, deep shadows, subtle cyan and
> electric-blue accent lighting, teal-and-navy color grade, shallow depth of field,
> photorealistic, premium tech aesthetic, no text, no logos, no watermarks, no people's
> faces in focus. 16:9 unless noted.

**Brand colors to echo in the lighting:** deep blue `#1E3A8A`, cyan `#22D3EE`,
near-black `#05070D`.

**Universal negative prompt** (if Higgsfield supports one):
> text, watermark, logo, signature, blurry, low-res, cartoon, distorted, oversaturated,
> bright/light background, stock-photo cliché, cluttered

---

## 📍 Asset slots (generate these)

### 1. HERO — `hero.jpg`  *(required)* + optional `hero.mp4`
- **Where:** Full-screen background behind the main headline ("Technology made simple…").
- **Filename(s):** `assets/img/hero.jpg` (image) **and/or** `assets/video/hero.mp4` (video).
- **Dimensions:** 1920×1080 (16:9), landscape. Video: 1920×1080, 6–12s, silent, seamless loop.
- **Must be dark on the LEFT** (text sits over the left ~55%), detail/glow on the right.

**IMAGE prompt:**
> A cinematic wide shot inside a dark modern server room / data center, rows of black
> server racks receding into shadow, glowing cyan and amber fiber-optic cables, tiny
> blue and green status LEDs, volumetric haze, dramatic low-key lighting, the left side
> falling into deep shadow and the right side softly illuminated, teal-and-navy color
> grade, shallow depth of field, photorealistic, premium and moody. No text, no people.

**VIDEO prompt** (if you want an animated hero — recommended for Higgsfield):
> Slow cinematic dolly push through a dark data center, glowing cyan and amber fiber-optic
> cables gently pulsing, blinking server LEDs, drifting particles of light and haze, subtle
> camera parallax, seamless loop, moody low-key lighting, teal-and-navy grade, photorealistic,
> no text, no people. Calm and hypnotic, 8-second loop.

---

### 2. SECURITY FEATURE — `security.jpg`  *(required)*
- **Where:** The "Most technicians fix your PC. I also lock it down." band.
- **Filename:** `assets/img/security.jpg`
- **Dimensions:** 1600×1000 (roughly 16:10), landscape.
- **Must be darker/detailed on the LEFT** (text + button sit over the left side).

**IMAGE prompt:**
> Extreme close-up of a glowing circuit board or motherboard, illuminated traces in
> cyan and electric blue, a softly lit microchip, shallow depth of field with dreamy bokeh,
> a faint holographic padlock or shield motif suggested in the light (subtle, not literal),
> dark background, cinematic macro photography, teal-and-navy color grade, premium and
> secure feeling. No text, no people, no obvious icons.

*(Optional video `security.mp4` — same framing, slow drifting focus across the board.)*

---

### 3. CONTACT / CTA — `cta.jpg`  *(required)*
- **Where:** Background behind the "Let's get your tech sorted." contact section.
- **Filename:** `assets/img/cta.jpg`
- **Dimensions:** 1920×1080 (16:9), landscape.
- **Should be darkest at TOP** (fades into the section above) and can glow toward the bottom.

**IMAGE prompt:**
> A cinematic abstract of a glowing digital network — points of light connected by faint
> cyan lines forming a constellation-like mesh, or long-exposure light trails over a dark
> cityscape at night suggesting connectivity, deep navy-to-black background, electric-blue
> and cyan glow, atmospheric haze, photorealistic, premium and calm, plenty of negative
> space. No text, no people, no logos.

---

### 4. OPEN GRAPH IMAGE — `og-image.jpg`  *(optional but recommended)*
- **Where:** The preview image shown when the site is shared on social media / messaging.
- **Filename:** `assets/img/og-image.jpg`
- **Dimensions:** **1200×630 exactly** (this ratio is required by social platforms).
- Text will NOT be added by generation — keep it clean; the brand name is added by the page metadata.

**IMAGE prompt:**
> A cinematic dark tech banner, 1200x630, a glowing server room or circuit board on the
> right two-thirds fading into deep shadow on the left, cyan and electric-blue accent glow,
> teal-and-navy color grade, lots of dark negative space on the left for a title overlay,
> photorealistic, premium. No text, no people, no logos.

---

### 5. PORTRAIT / HEADSHOT — `lwazi.jpg`  *(optional — real photo preferred)*
- **Where:** Not currently placed in the layout, but recommended for the About section
  to build trust. Tell me if you want me to add an About-section portrait slot.
- **Filename:** `assets/img/lwazi.jpg`
- **Dimensions:** 800×1000 (4:5 portrait).
- ⚠️ **Best practice:** use a **real photo of Lwazi** here, not AI — a portfolio's headshot
  should be the actual person. Only generate a stylized/abstract avatar if a real photo
  isn't available yet.

**IF generating a placeholder avatar (not a fake face):**
> An abstract stylized silhouette of an IT professional against a dark background with
> cyan rim lighting, face not clearly visible, cinematic and moody, teal-and-navy grade,
> premium. Suggestive, not a realistic identifiable person. No text.

---

## 📥 How to drop files in

1. Generate the asset in Higgsfield using the prompt above.
2. Download it and **rename it to the exact filename** (e.g. `hero.jpg`).
3. Put images in **`assets/img/`** and videos in **`assets/video/`** (create the
   `video` folder if generating video — or just tell me and I'll create it).
4. Refresh the page. The placeholder disappears and your asset appears.
5. Tell me when files are in and I'll re-check everything renders + optimize sizing.

### File format & size tips
- **Images:** JPG (photos) — aim for < 500 KB each. If Higgsfield exports PNG, that's fine;
  I can convert/compress. WebP is ideal if available.
- **Video:** MP4 (H.264), silent, < 5 MB, 6–12s loop. Provide a poster still too if you can
  (name it `hero-poster.jpg`) — otherwise `hero.jpg` is used as the poster.

---

## ✅ Quick checklist

| # | Filename | Folder | Size | Required? | Status |
|---|---|---|---|---|---|
| 1 | `hero.jpg` | `assets/img/` | 1920×1080 | ✅ Yes | ⬜ generate |
| 1b| `hero.mp4` | `assets/video/` | 1920×1080 loop | Optional | ⬜ generate |
| 2 | `security.jpg` | `assets/img/` | 1600×1000 | ✅ Yes | ⬜ generate |
| 3 | `cta.jpg` | `assets/img/` | 1920×1080 | ✅ Yes | ⬜ generate |
| 4 | `og-image.jpg` | `assets/img/` | 1200×630 | Recommended | ⬜ generate |
| 5 | `lwazi.jpg` | `assets/img/` | 800×1000 | Optional (real photo!) | ⬜ generate |

> Note: `hero.jpg`, `security.jpg`, and `cta.jpg` currently contain the temporary
> Unsplash images so the site looks complete. Replacing them with your Higgsfield
> versions is a straight swap — same filenames.
