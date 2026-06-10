# LOOP — Static Next.js Site

A modern, single-page rebuild of [loop.org.pk](https://loop.org.pk/) using **Next.js (static export)**, **Tailwind CSS**, and the **Outfit** font with `#019A69` as the accent color. The whole landing page lives on the home route and the nav links scroll to in-page sections.

## Tech

- Next.js 15 (App Router, `output: "export"` → fully static)
- Tailwind CSS 3
- Outfit (Google Font via `next/font`)
- SEO: metadata, OpenGraph, Twitter cards, JSON-LD Organization schema, sitemap.xml, robots.txt

## Develop

```bash
npm install
npm run dev      # http://localhost:3000
```

## Build (static)

```bash
npm run build    # outputs static site to ./out
```

## Deploy on Vercel (via GitHub)

1. Push this folder to a GitHub repository.
2. In Vercel, **New Project → Import** the repo.
3. Framework preset: **Next.js** (auto-detected). No env vars needed.
4. Deploy. Vercel runs `next build` and serves the static output.

> The newsletter form posts to FormSubmit (`info@loop.org.pk`). On first submission FormSubmit sends a one-time confirmation email to activate it. Swap the `action` URL in `app/page.tsx` for any form backend you prefer.

## Editing content

- Page sections & copy: `app/page.tsx`
- Navigation: `components/Header.tsx`
- Colors / fonts: `tailwind.config.ts`, `app/globals.css`
- Images: `public/images/`
- Stats counters use placeholder numbers in `app/page.tsx` (`STATS`) — update with real figures.
