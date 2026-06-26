export const SITE = {
  name: "ChargeCalc HQ",
  shortName: "ChargeCalc",
  domain: "chargecalchq.vercel.app",
  url: "https://chargecalchq.vercel.app",
  tagline: "EV Charger Load Calculator, Permit Requirements & Rebate Lookup",
  description:
    "Free NEC Article 625 / 220 load calculator for Level 2 EV charger installs. Check whether your electrical panel has spare capacity, get the required breaker and wire size, and look up local permit requirements and utility rebates.",
  author: "ChargeCalc HQ",
  twitter: "@chargecalchq",
} as const;

export function pageTitle(t?: string) {
  return t ? `${t} | ${SITE.name}` : `${SITE.name} — ${SITE.tagline}`;
}
