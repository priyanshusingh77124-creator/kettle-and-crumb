@AGENTS.md

# Kettle & Crumb

## Goal
A one-page landing site for **Kettle & Crumb**, a fictional café in Koregaon Park, Pune. It's a freelance portfolio demo aimed at small-business clients, so it has to look professional, load fast and work perfectly on mobile. The brand is fictional: never use real café names, logos or contact details.

## Stack
- Next.js 16 (App Router, TypeScript, Turbopack), Tailwind CSS v4 (tokens in `@theme` in `src/app/globals.css`)
- `next/font/google` for fonts, `next/image` for every photo
- No database, no CMS. Deployed on Vercel.
- This Next.js version may differ from training data: read `node_modules/next/dist/docs/` before using an API.

## Sections (one page)
Sticky navbar, hero, about, menu, gallery, opening hours + location, footer, floating WhatsApp order button.

## Design direction: "Irani café, steamed fresh"
Pune's old Irani cafés (cutting chai, bun maska, bentwood chairs, checkered tiles, hand-painted price boards), made modern.

| Token | Hex | Use |
|---|---|---|
| `enamel` | `#0F5257` | Navbar on scroll, menu board, footer |
| `steam` | `#EEF3EF` | Page background |
| `chai` | `#3B2416` | Text on light backgrounds |
| `haldi` | `#EBB443` | Prices, CTA, highlights. **Only on Enamel (4.7:1), never as text on Steam** |
| `gulab` | `#E7B7A8` | Tile pattern and small accents only |
| white | `#FFFFFF` | Text on Enamel |

- **Type:** Young Serif (`font-display`, headings only, weight 400) + Figtree (`font-sans`, body/UI, 400/600, `tabular-nums` for prices). Body 17px / 1.6, lines no wider than about 65 characters.
- **Signature:** the menu is an Irani-café price board: an Enamel panel with serif item names, dotted leaders, Haldi ₹ prices and a Gulab checkered-tile border. Spend the boldness there; keep everything else quiet.
- Left-aligned layouts. Sentence-case headings. No all-caps eyebrow labels, no identical card grids, no purple gradients, no fade-in on every section.
- Motion: one steam-curl animation in the hero only, turned off for `prefers-reduced-motion`.

## Rules
- **All editable content lives in `src/data/cafe.ts`** (name, tagline, copy, menu, ₹ prices, hours, address, phone, WhatsApp, gallery alt text). Components never hard-code copy. Format prices with `formatINR()` from `src/lib/format.ts`.
- Mobile-first. Lighthouse 90+ on mobile (performance, accessibility, best practices, SEO).
- Accessibility: WCAG AA contrast, visible focus states, meaningful alt text, full keyboard navigation, correct heading order (one h1).
- After every UI change: Playwright screenshots at 375, 768 and 1440 px, reviewed and fixed before calling a step done.
- Photos: free-licence (Unsplash), resized, stored in `public/images/`, credited in the README.
- Contact details are placeholders, and the site states it's a demo (footer notice).
- Git: after each step's commit, push to GitHub (`git push`; origin is https://github.com/priyanshusingh77124-creator/kettle-and-crumb, branch `main`). Never commit `.env*` files or secrets.
- Finish with `README.md` and `CASE_STUDY.md`. The case study is for non-technical clients and says clearly that this is a demo.
