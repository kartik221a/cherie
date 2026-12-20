# Writing With Cherie — the digital home of *Summer of '94*

A cinematic, nostalgic author website for **Cherie Wolfe** (*Writing With Cherie*),
built around her debut novel **Summer of '94**. Golden-hour design, real 3D,
and a newsletter that stores subscribers **directly in a private Google Sheet** —
no backend, no database.

> *"Some summers never really end. They simply become stories."*

---

## Tech stack

| Layer | Tools |
| --- | --- |
| Framework | **Next.js (App Router) + React + TypeScript** |
| Styling | **Tailwind CSS v4**, custom editorial design system |
| 3D | **Three.js + React Three Fiber + Drei** (real 3D book) |
| Motion | **Motion (framer-motion)** + **GSAP ScrollTrigger** |
| Icons | Lucide React |
| Content | Local Markdown journal (`content/blog/`) + central config (`content/site.ts`) |
| Newsletter | **Google Apps Script → private Google Sheet** (no backend) |
| SEO | Next.js Metadata API, sitemap, robots, JSON-LD, Open Graph |

Inspiration & component patterns: [reactbits.dev](https://reactbits.dev),
[motion.dev](https://motion.dev), [magicui.design](https://magicui.design),
[ui.aceternity.com](https://ui.aceternity.com), [21st.dev](https://21st.dev),
[gsap.com](https://gsap.com) — re-implemented as small local components
(`SplitWords`, `MagneticButton`, `TiltCard`, `Marquee`, film grain, postmarks)
and customized for the 1994-summer aesthetic.

---

## Quick start

```bash
npm install
cp .env.example .env.local   # fill in your values
npm run dev                  # http://localhost:3000
```

Production:

```bash
npm run build
npm start
```

---

## Pages

| Route | What it is |
| --- | --- |
| `/` | Homepage — 3D-book hero, story intro, book showcase, about, postcard scrapbook, videos, Instagram, journal, newsletter |
| `/book` | The book — 3D presentation, synopsis, edition details, Amazon links |
| `/about` | About Cherie — editorial bio, postcard facts, social links |
| `/explore` | Explore the story — postcard wall, themes, spoiler-free world |
| `/journal` + `/journal/[slug]` | Writing journal — Markdown posts, TOC, reading time, share links |
| `/videos` | Real YouTube gallery with category filter and in-page lightbox |
| `/contact` | mailto-powered contact letter (no backend) |
| `/privacy` | Privacy policy (Google Sheets storage, deletion, consent) |

---

## Newsletter — *Letters from Cherie* (Google Sheets, no backend)

The most important functional feature. Architecture:

```
Website form  →  hidden iframe POST  →  Google Apps Script Web App  →  private Google Sheet
                                      ←  validated postMessage  ←
```

- **Spam protection:** hidden honeypot, minimum fill time, per-email rate
  limiting (CacheService), server-side email validation, strict field handling.
- **Duplicate prevention:** LockService-guarded lookup; emails normalized to
  lowercase; unsubscribed addresses are only re-activated with fresh explicit
  consent.
- **Honest states:** success/duplicate/invalid/error messages — a success is
  only shown after the sheet write is confirmed.

**Full setup guide (spreadsheet → Apps Script → deploy → env var → tests):**
[`documentation/newsletter-setup.md`](documentation/newsletter-setup.md)

The script lives at [`scripts/google-apps-script/Code.gs`](scripts/google-apps-script/Code.gs).

The site reads the endpoint from `NEXT_PUBLIC_NEWSLETTER_ENDPOINT`. Until it is
configured, the form shows the (honest) error state instead of pretending.

---

## Editing content

Everything that changes often lives in two places:

### 1. `content/site.ts`
Book facts, Amazon links, social URLs, video list, about copy, nav links.
Facts verified from Cherie's public profiles are marked `VERIFIED`;
starter copy is marked `EDIT`.

### 2. `content/blog/*.md`
One Markdown file per journal entry:

```markdown
---
title: "The title"
category: "Behind the Book"
date: "2026-11-02"
excerpt: "One-sentence summary shown on cards."
---

Your **Markdown** content here.
```

Categories currently used: *Behind the Book*, *The Publishing Journey*,
*Book Updates* (add any new one — the site adapts).

### 3. Replacing assets

| Asset | File(s) | Notes |
| --- | --- | --- |
| Book cover | `public/images/book-cover.jpg` | Currently the real cover artwork. |
| Author photo | `public/images/portrait-placeholder.jpg` | **Placeholder** — replace with a real photo of Cherie (keep the name, or update references). |
| Mood imagery | `public/images/mood/*` | Curated summer-nostalgia placeholders for the scrapbook/Instagram sections — swap for Cherie's own photos before launch. |
| Video thumbnails | `public/images/youtube/<videoId>.jpg` | Auto-matched to the video IDs in `content/site.ts`. |
| OG image | `public/images/og.jpg` | Social sharing preview (1200×630). |
| 3D textures | `public/textures/{pages,spine}.jpg` | Generated page-edge & spine textures for the 3D book. |

---

## Environment variables

Copy `.env.example` → `.env.local`:

```
NEXT_PUBLIC_NEWSLETTER_ENDPOINT=   # deployed Apps Script /exec URL
NEXT_PUBLIC_SITE_URL=              # live domain (SEO/canonicals)
NEXT_PUBLIC_CONTACT_EMAIL=         # shown on the contact page
```

All variables are public-safe. **No private credentials, service-account keys,
or OAuth secrets belong here** — the Apps Script runs as the spreadsheet owner,
so nothing sensitive ever ships to the browser.

---

## Deployment

### Vercel (recommended)

1. Push this repository to GitHub.
2. In Vercel: *Add New Project → Import* the repo (framework auto-detected).
3. Add the three environment variables above in *Project Settings → Environment Variables*.
4. Deploy. Every push to `main` redeploys automatically.

Works with any Next.js-compatible host (Netlify, Cloudflare Pages, self-hosted
Node via `npm run build && npm start`).

### Before launch checklist

- [ ] Set up the Google Sheet + Apps Script and paste the `/exec` URL into `.env.local` (guide above)
- [ ] Replace `NEXT_PUBLIC_SITE_URL` with the real domain
- [ ] Replace `NEXT_PUBLIC_CONTACT_EMAIL` with a real address
- [ ] Replace the author photo placeholder with a real photo
- [ ] Replace mood imagery with Cherie's own photos where possible
- [ ] Replace the starter journal entries with real posts
- [ ] Confirm the book cover asset is the final official artwork

---

## Accessibility & performance notes

- Respects `prefers-reduced-motion` (animations, 3D idle motion and parallax pause).
- Static cover fallback when WebGL is unavailable; 3D is lazy-loaded, client-only.
- Semantic HTML, skip link, focus-visible styles, aria labels on interactive media.
- Images served via `next/image`; fonts self-hosted through `next/font`.

## Project structure

```
app/                  # pages (App Router) + sitemap/robots/loading/error/404
components/
  layout/             # navbar, footer, custom cursor
  sections/           # homepage sections
  three/              # R3F book scene + lazy canvas wrapper
  ui/                 # buttons, reveals, polaroids, postmark, marquee…
  newsletter/         # the Google Sheets-powered form
content/
  site.ts             # all editable copy & links
  blog/               # journal posts (Markdown)
lib/                  # blog loader, utils
public/               # images, textures
scripts/
  google-apps-script/ # Code.gs — the newsletter backend
documentation/        # newsletter setup guide
```
