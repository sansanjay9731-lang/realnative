import type { MetadataRoute } from "next";
import { farms } from "@/lib/data";

const BASE = "https://realnative.in";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();

  const staticRoutes: MetadataRoute.Sitemap = [
    { url: `${BASE}/`, lastModified: now, changeFrequency: "weekly", priority: 1 },
    { url: `${BASE}/boxes`, lastModified: now, changeFrequency: "weekly", priority: 0.9 },
    { url: `${BASE}/farms`, lastModified: now, changeFrequency: "monthly", priority: 0.8 },
    { url: `${BASE}/community`, lastModified: now, changeFrequency: "monthly", priority: 0.8 },
    { url: `${BASE}/join`, lastModified: now, changeFrequency: "monthly", priority: 0.9 },
  ];

  const farmRoutes: MetadataRoute.Sitemap = farms.map((f) => ({
    url: `${BASE}/farms/${f.slug}`,
    lastModified: now,
    changeFrequency: "monthly",
    priority: 0.7,
  }));

  return [...staticRoutes, ...farmRoutes];
}
