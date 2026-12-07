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
- Left-aligned layouts. Sentence-case headings. No all-caps eyebrow labels, no identical card grids, no purple gradients, no fade-in on every section, no big-number stat blocks.
- **Hero:** photo in an arched frame (after Irani-café arched windows) with the illustrated chai glass overlapping its corner.
- **Menu on mobile:** tabs per category below 1024px; all three columns side by side from 1024px.
- Motion (decided 2026-12-07): ambient motion is only the hero steam curls. Allowed beyond that: one CSS scroll-driven entrance on the menu board (`board-rise`, transform only, never hides content), the floating order button sliding in once the hero's WhatsApp button scrolls away, and press feedback (`active:scale-[0.97]`). All transitions use `ease-snappy`, stay under 300ms, and switch off for `prefers-reduced-motion`. No animation libraries.

## Rules
- **All editable content lives in `src/data/cafe.ts`** (name, tagline, copy, menu, ₹ prices, hours, address, phone, WhatsApp, gallery alt text). Components never hard-code copy. Format prices with `formatINR()` from `src/lib/format.ts`.
- Mobile-first. Lighthouse 90+ on mobile (performance, accessibility, best practices, SEO).
- Accessibility: WCAG AA contrast, visible focus states, meaningful alt text, full keyboard navigation, correct heading order (one h1).
- After every UI change: Playwright screenshots at 375, 768 and 1440 px, reviewed and fixed before calling a step done.
- Photos: free-licence (Pexels or Unsplash), never of real named cafés, never with watermarks cropped out. Resized with sharp, stored in `public/images/`, statically imported in `cafe.ts`, credited in `cafe.ts` (`photoCredits`, shown in the footer) and in the README.
- The above-the-fold hero photo uses `loading="eager"` + `fetchPriority="high"` (`priority` is deprecated in Next 16).
- Contact details are placeholders, and the site states it's a demo (footer notice). The `HireStrip` above the navbar links to the designer's portfolio; it renders only when `hireStrip.href` is set (empty until the portfolio page is live).
- Git: after each step's commit, push to GitHub (`git push`; origin is https://github.com/priyanshusingh77124-creator/kettle-and-crumb, branch `main`). Never commit `.env*` files or secrets.
- Finish with `README.md` and `CASE_STUDY.md`. The case study is for non-technical clients and says clearly that this is a demo.
