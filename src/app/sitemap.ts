import type { MetadataRoute } from "next";
import { LEGAL_ROUTES, SITE } from "@/lib/site-config";

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date("2026-12-31T00:00:00.000Z");

  return [
    {
      url: SITE.canonicalUrl,
      lastModified,
      changeFrequency: "weekly",
      priority: 1,
    },
    ...LEGAL_ROUTES.map((route) => ({
      url: `${SITE.canonicalUrl}${route.href}`,
      lastModified,
      changeFrequency: "monthly" as const,
      priority: 0.5,
    })),
  ];
}
