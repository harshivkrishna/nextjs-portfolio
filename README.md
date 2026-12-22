# Harshivkrishna — Freelance Web Developer Portfolio

Personal portfolio of **Harshivkrishna**, a freelance web developer based in Chennai, India. Built with Next.js, React, TypeScript, Tailwind CSS, Framer Motion and React Three Fiber.

## Highlights

- Freelancer-focused landing page with services, selected client work, experience, process and a clear contact CTA
- Eight client projects with custom 1440×900 covers:
  - [IRA Hospitality](https://www.irahospitality.co.in/)
  - [Irya Vineyards](https://iryavineyards.com/)
  - IRA Hospitality HRMS — enterprise HR and payroll platform (live demo available on request)
  - [Stories by Credible](https://credible-rho.vercel.app/)
  - [Bakesnaya](https://bakesnaya.vercel.app/)
  - [ZIVRA](https://zivra-tau.vercel.app/)
  - [Mighty Plethora Events](https://mighty-plethora-web.vercel.app/)
  - HomeSphere (live demo available on request)
- Interactive 3D globe, animated hero, copy-email micro-interaction, responsive design and accessible navigation
- Forced dark theme, reduced motion support and lazy-loaded decorative artwork

## SEO

- Single semantic `<h1>` in the hero with a clean `h1` → `h2` → `h3` heading hierarchy
- Rich metadata with canonical URL, keywords, authors, Open Graph and Twitter cards using a dedicated 1200×630 `/og-image.png`
- `@graph` JSON-LD covering `WebSite`, `Person`, `ProfessionalService` (with service catalog), `ItemList` of client projects and `FAQPage`
- Visible FAQ section backed by `<details>` elements and matching structured data
- `robots.txt`, image-enabled `sitemap.xml` with a stable `lastModified`, web app manifest, PNG favicons and Apple touch icon
- `/llms.txt` generated from the same project, service and FAQ data as the site
- Security headers (`X-Content-Type-Options`, `X-Frame-Options`, `Referrer-Policy`, `Permissions-Policy`) and `X-Powered-By` disabled

## Tech Stack

- Next.js 16 (App Router, Turbopack)
- React 19 + TypeScript
- Tailwind CSS 3 + `tailwindcss-animate`
- Framer Motion 15
- Three.js + React Three Fiber + Drei + three-globe
- ESLint 9 (flat config, `eslint-config-next`)

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the development server |
| `npm run build` | Create a production build |
| `npm run start` | Run the production server |
| `npm run lint` | Lint with ESLint |
| `npm run typecheck` | Type-check with TypeScript |

## Environment Variables

| Variable | Description |
| --- | --- |
| `NEXT_PUBLIC_SITE_URL` | Public site URL used for canonical links, Open Graph, JSON-LD, `robots.txt`, `sitemap.xml` and `/llms.txt` (for example `https://harshivkrishna.vercel.app`). |

If `NEXT_PUBLIC_SITE_URL` is not set, the site falls back to Vercel's `VERCEL_PROJECT_PRODUCTION_URL`, then `VERCEL_URL`, and finally `https://harshivkrishna.vercel.app`.

## Contact

- Email: [harshivkrishnam@gmail.com](mailto:harshivkrishnam@gmail.com)
- GitHub: [github.com/harshivkrishna](https://github.com/harshivkrishna)
- LinkedIn: [linkedin.com/in/harshivkrishnam](https://www.linkedin.com/in/harshivkrishnam)
- Instagram: [instagram.com/harshivkrishna](https://www.instagram.com/harshivkrishna/)
