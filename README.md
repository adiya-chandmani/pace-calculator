# Pace Calculator

A fast, SEO-friendly microtool built with Next.js App Router and TypeScript. It helps runners and walkers calculate pace per kilometer, pace per mile, average speed, and basic split estimates from a total time and distance.

## Features

- Pace per kilometer and pace per mile
- Average speed in km/h and mph-friendly conversion context
- Common race split estimates for quick planning
- Static-first marketing pages: home, about, privacy, terms, and contact
- `robots.txt` and `sitemap.xml` generated from `NEXT_PUBLIC_SITE_URL`

## Local development

```bash
npm install
npm run build
npm run dev
```

## Environment

Create `.env.local` with:

```bash
NEXT_PUBLIC_SITE_URL=https://your-domain.example
```

## AdSense placeholder

Do not add AdSense until the production domain is live and approved. When the domain is ready, add the verification and ad units after reviewing Core Web Vitals and layout stability.

## Deploy

Vercel import is still needed because the Vercel CLI is not configured in this environment.
