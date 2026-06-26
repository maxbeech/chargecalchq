import type { MetadataRoute } from "next";
import { SITE } from "@/lib/site";
import { PERMIT_CITIES } from "@/lib/permits";
import { REBATE_PROGRAMS } from "@/lib/rebates";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = SITE.url;
  const now = new Date();

  const staticRoutes = ["", "/ev-charger-permit", "/ev-charger-rebate", "/guides", "/about"].map((p) => ({
    url: `${base}${p}`,
    lastModified: now,
    changeFrequency: "weekly" as const,
    priority: p === "" ? 1 : 0.7,
  }));

  const permitRoutes = PERMIT_CITIES.map((c) => ({
    url: `${base}/ev-charger-permit/${c.stateSlug}/${c.citySlug}`,
    lastModified: now,
    changeFrequency: "monthly" as const,
    priority: 0.6,
  }));

  const rebateRoutes = REBATE_PROGRAMS.map((r) => ({
    url: `${base}/ev-charger-rebate/${r.stateSlug}/${r.utilitySlug}`,
    lastModified: now,
    changeFrequency: "monthly" as const,
    priority: 0.6,
  }));

  return [...staticRoutes, ...permitRoutes, ...rebateRoutes];
}
