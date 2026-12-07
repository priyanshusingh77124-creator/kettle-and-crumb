# Kettle & Crumb

A one-page website for **Kettle & Crumb**, a fictional Irani-style café in Koregaon Park, Pune. It's a portfolio demo: the café, its contact details and its menu are made up.

## Stack

- Next.js 16 (App Router, TypeScript, Turbopack), deployed on Vercel
- Tailwind CSS v4, design tokens in `src/app/globals.css`
- `next/font` (Young Serif + Figtree) and `next/image` (AVIF/WebP, blur placeholders)
- No database or CMS: all copy, prices, hours and photos live in `src/data/cafe.ts`

## Run it

```bash
npm install
npm run dev
```

## "Want a site like this?" strip

A thin bar above the navbar points visitors to the designer's portfolio. It stays hidden until `hireStrip.href` in `src/data/cafe.ts` is set to the portfolio URL.

## Lighthouse (production build, 2026-12-07)

| | Performance | Accessibility | Best practices | SEO |
|---|---|---|---|---|
| Mobile | 94 | 100 | 100 | 100 |
| Desktop | 100 | 100 | 100 | 100 |

## Photo credits

All photos are from [Pexels](https://www.pexels.com/license/) (free to use), cropped and resized.

- Chai being poured from a kettle: [Swastik Arora](https://www.pexels.com/photo/traditional-chai-making-10389156/)
- Fresh buns: [Anthony Rahayel](https://www.pexels.com/photo/fresh-buns-in-bakery-16107642/)
- Café interior with checkered floor: [THONG NGUYEN](https://www.pexels.com/photo/cozy-vintage-cafe-interior-with-natural-light-37546804/)
- Masala chai on marble: [Abhinav Singh](https://www.pexels.com/photo/masala-chai-with-ginger-on-marble-surface-29650995/)
- Chair and lamp: [mingche lee](https://www.pexels.com/photo/vintage-chair-and-a-lamp-on-the-desk-17175332/)
