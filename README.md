# PharmaNotes — D.Pharm 1st Year Notes (Astro.js)

A mobile-first, 100% static D.Pharm 1st Year (PCI ER-2020) study notes and mock test website built with **Astro.js**, **Content Collections**, and **Tailwind CSS v4**.

All chapters are pre-rendered into fast static HTML (`dist/`) with full OpenGraph meta tags, Schema.org JSON-LD markup, `/robots.txt`, `/sitemap-index.xml`, and `/rss.xml`.

## Adding or Updating Chapters (via Git)

Add a `.md` file inside `src/content/posts/` with frontmatter:

```yaml
---
title: "Chapter 4: Semisolid Dosage Forms"
description: "Ointment bases, creams, gels, and evaluation tests."
pubDate: 2026-12-13
topic: "Pharmaceutics"
chapter: 4
subjectOrder: 1
tags:
  - ointments
  - semisolids
  - pci-er2020
---
```

Commit and push to Git—your host automatically rebuilds the pages, search index, `/sitemap-index.xml`, and `/rss.xml`.

## Branding & Mock Test MCQs

- **Branding:** Edit `src/config/site.ts` to update your site name, optional logo, tagline, program labels, footer text, and default domain.
- **Mock Test Questions:** Replace the demo MCQs in `src/data/mock-questions.json` (1 mark and 30 seconds per question by default).

## How to Go Live

### Option 1: Cloudflare Pages / Vercel / Netlify (Free, Recommended)
1. Push this project to a GitHub repository.
2. Connect the repository in **Cloudflare Pages**, **Vercel**, or **Netlify**.
3. Set the build settings:
   - **Build command:** `npm run build`
   - **Output directory:** `dist`
   - **Environment variable:** `SITE_URL=https://your-domain.com` (so canonical URLs, `robots.txt`, `sitemap-index.xml`, and `rss.xml` use your real domain)
4. Deploy—every future Git push automatically updates your live site.

### Option 2: Shared Hosting / cPanel / Apache (Static Upload)
1. Run `SITE_URL=https://your-domain.com npm run build` locally.
2. Upload everything inside the generated `dist/` folder directly into `public_html/`.

### Option 3: Node.js Hosting (Render / Railway / Cloud Run)
1. Build command: `npm install && npm run build`
2. Start command: `npm start` (runs `server.ts` serving `dist/` on `PORT` or `3000` with security headers)
3. Set `SITE_URL=https://your-domain.com`.
