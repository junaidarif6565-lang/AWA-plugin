import type { MetadataRoute } from "next";
import { seedDocuments } from "@/lib/docs-content";

export default function sitemap(): MetadataRoute.Sitemap {
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://wpcloneflow.dev";
  const routes = [
    "", "/features", "/how-it-works", "/pricing", "/documentation", "/support",
    ...seedDocuments.map((doc) => `/documentation/${doc.slug}`),
  ];
  return routes.map((route) => ({
    url: `${siteUrl}${route}`,
    lastModified: new Date(),
    changeFrequency: route ? "monthly" : "weekly",
    priority: route ? 0.7 : 1,
  }));
}
