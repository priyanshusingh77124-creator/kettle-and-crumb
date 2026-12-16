# Kettle & Crumb

A one-page website for **Kettle & Crumb**, a fictional Irani-style café in Koregaon Park, Pune. It's a portfolio demo: the café, its contact details and its menu are made up.

**Live:** https://kettle-and-crumb-fawn.vercel.app — **Case study for clients:** [CASE_STUDY.md](CASE_STUDY.md)

## Stack

- Next.js 16 (App Router, TypeScript, Turbopack), deployed on Vercel
- Tailwind CSS v4, design tokens in `src/app/globals.css`
- `next/font` (Young Serif + Figtree) and `next/image` (AVIF/WebP, blur placeholders)
- No database or CMS: all copy, prices, hours and photos live in `src/data/cafe.ts`

## Deploy

Linked to the Vercel project `kettle-and-crumb`. Vercel isn't connected to the GitHub repo, so pushes don't deploy automatically; deploy with:

```bash
npx vercel deploy --prod
```

## Run it

```bash
npm install
npm run dev
```

## "Want a site like this?" strip

A thin bar above the navbar points visitors to the designer's portfolio. It links to https://headscratch.vercel.app. Empty `hireStrip.href` in `src/data/cafe.ts` to hide it. Opening the site with `?plain` also hides it, for freelance sites that don't allow contact links.

## Lighthouse (2026-12-07)

| | Performance | Accessibility | Best practices | SEO |
|---|---|---|---|---|
| Mobile (live site) | 98 | 100 | 100 | 100 |
| Desktop | 100 | 100 | 100 | 100 |

## Photo credits

All photos are from [Pexels](https://www.pexels.com/license/) (free to use), cropped and resized.

- Chai being poured from a kettle: [Swastik Arora](https://www.pexels.com/photo/traditional-chai-making-10389156/)
- Fresh buns: [Anthony Rahayel](https://www.pexels.com/photo/fresh-buns-in-bakery-16107642/)
- Café interior with checkered floor: [THONG NGUYEN](https://www.pexels.com/photo/cozy-vintage-cafe-interior-with-natural-light-37546804/)
- Masala chai on marble: [Abhinav Singh](https://www.pexels.com/photo/masala-chai-with-ginger-on-marble-surface-29650995/)
- Chair and lamp: [mingche lee](https://www.pexels.com/photo/vintage-chair-and-a-lamp-on-the-desk-17175332/)
