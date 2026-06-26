# ChargeCalc HQ

Free **NEC Article 625 load calculator** for Level 2 EV charger installs, plus **permit requirements** and **utility rebate** lookups.

Live: https://chargecalchq.vercel.app

## What it does

- **NEC 625 / 220 load calculator** — enter your panel rating, EVSE charging current, existing load, conductor material, and run length. Get the required circuit ampacity (125% of charging current, continuous-load rule), the next standard breaker, the copper/aluminum wire gauge (NEC Table 310.16, 75 °C), a pass/fail panel-capacity verdict, and an installed-cost estimate.
- **NEC 220 standard-method estimator** — derive an existing panel load from home square footage + major appliances when you don't know it.
- **Permit requirements by city** — `/ev-charger-permit/[state]/[city]` — typical cost, timeline, inspections, and the official AHJ link.
- **Utility rebate lookup** — `/ev-charger-rebate/[state]/[utility]` — the program and a link to the official application page.
- **GEO/SEO artifacts** — JSON-LD (WebApplication + FAQPage), `sitemap.xml`, `robots.txt`, and `/llms.txt` for LLM citation.

## Tech stack

- Next.js 14 (App Router, TypeScript)
- Tailwind CSS 3
- Fully static (SSG) — no database required for the core tool
- Deploys on Vercel

## Develop

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # production build (static export of 30+ pages)
```

## Adding cities / utilities

Programmatic SEO pages are generated from seed data:

- Cities: `lib/permits.ts` → adds a `/ev-charger-permit/[state]/[city]` page automatically.
- Utilities: `lib/rebates.ts` → adds a `/ev-charger-rebate/[state]/[utility]` page automatically.

`app/sitemap.ts` and `public/llms.txt` should be kept in sync when expanding coverage.

## Disclaimer

All figures are planning estimates using standard residential NEC assumptions. Final breaker, wire, and panel decisions must be made by a licensed electrician per the adopted NEC edition and verified by the local inspector. Permit fees and rebate amounts must be confirmed on the linked official pages.
