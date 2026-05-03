import type { MetadataRoute } from "next";
import { SERVICES } from "@/lib/data/services";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = "https://hearthandhaul.com";
  const staticRoutes = ["", "/services", "/about", "/areas", "/quote"].map(
    (p) => ({
      url: `${base}${p}`,
      lastModified: new Date(),
      changeFrequency: "monthly" as const,
      priority: p === "" ? 1 : 0.8,
    })
  );

  const serviceRoutes = SERVICES.map((s) => ({
    url: `${base}/services/${s.slug}`,
    lastModified: new Date(),
    changeFrequency: "monthly" as const,
    priority: 0.7,
  }));

  return [...staticRoutes, ...serviceRoutes];
}
