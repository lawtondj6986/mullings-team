import type { MetadataRoute } from "next";
import { site } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();
  return [
    { url: site.url, lastModified, changeFrequency: "monthly", priority: 1 },
    { url: `${site.url}/properties`, lastModified, changeFrequency: "weekly", priority: 0.8 },
    { url: `${site.url}/brief`, lastModified, changeFrequency: "monthly", priority: 0.6 },
    { url: `${site.url}/privacy`, lastModified, changeFrequency: "yearly", priority: 0.2 },
    { url: `${site.url}/terms`, lastModified, changeFrequency: "yearly", priority: 0.2 },
  ];
}
