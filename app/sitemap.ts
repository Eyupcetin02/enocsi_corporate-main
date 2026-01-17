import type { MetadataRoute } from "next";

const routes = [
  "", "about", "contact", "contracts", "cookie-policy",
  "host-tool", "license", "privacy-policy", "sca", "terms-of-use",
];

const BASE = process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.enocsi.com";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const items: MetadataRoute.Sitemap = [];

  for (const slug of routes) {
    const path = slug ? `/${slug}` : "/";
    const url = `${BASE}${path}`;

    items.push({
      url,
      lastModified: now,
      changeFrequency: "weekly",
      priority: slug === "" ? 1 : 0.7,
    });
  }

  return items;
}
