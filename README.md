# Sajid portfolio

Next.js 15 (App Router), Tailwind CSS 4, Framer Motion. Static pages, ready for Vercel.

## Run locally

```bash
npm install
cp .env.example .env.local   # then edit
npm run dev                  # http://localhost:3000
```

Production check: `npm run build && npm start`. Do not run `npm run build` while `npm run dev` is running, because they share the `.next` folder and the dev server breaks. To build safely alongside dev, set `NEXT_DIST_DIR=.next-test` first.

## Deploy to Vercel

1. Push this repo to GitHub.
2. In Vercel: **Add New > Project**, import the repo. The Next.js preset needs no changes.
3. Add environment variables (Project > Settings > Environment Variables):
   - `NEXT_PUBLIC_SITE_URL` = your final URL, no trailing slash (for example `https://sajid.dev`). Drives canonical URLs, sitemap, robots and Open Graph.
   - `NEXT_PUBLIC_FORM_ENDPOINT` (optional) = a Formspree-style endpoint. Without it the contact form opens the visitor's email app.
4. Deploy. Then add your custom domain and redeploy so `NEXT_PUBLIC_SITE_URL` matches it.

## Where to edit

| What | File |
| --- | --- |
| Email, booking link, socials, hero proof, services, tech, About copy | `data/site.ts` |
| Case studies (add one by adding an object) | `data/projects.ts` |
| Real screenshots | put files in `public/projects/`, then set `image` on the project |
| Colours, fonts, spacing | `app/globals.css`, `app/layout.tsx` |

Text starting with `TODO` in the data files is a placeholder. The site hides it automatically, so replace it with real text and it appears.

## What is left to fill in

See TODO.md (kept local, not committed). Unfilled placeholders are hidden on the site, and draft projects (`draft: true` in `data/projects.ts`) are hidden everywhere until you finish them.

## Notes

- Design: dark theme with a warm accent, glass cards with a pointer-following spotlight, and an animated hero background. Colours are CSS variables in `app/globals.css`.
- Motion: scroll reveals use one shared IntersectionObserver plus CSS (`components/Reveal.tsx`). Framer Motion powers the scroll-progress bar, hero parallax, magnetic buttons and hover lift (`components/Motion.tsx`). The headline word reveal and page transition are CSS. Everything is switched off under `prefers-reduced-motion`.
- Skills show only what is in `data/site.ts` (`techGroups`). Add Mobile or Cloud & DevOps groups there if they are true for you; I did not invent them.
- Hero pill: `availability` in `data/site.ts`. Confirm it is true or set it to an empty string.
- `npm audit` reports a PostCSS advisory inside Next.js's own bundled copy. It is build-time only and fixed upstream in later Next releases.
