import type { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.enocsi.com";

  return {
    rules: [
      { userAgent: "*", allow: "/" },
      { userAgent: "*", disallow: ["/api/"] },
    ],
    sitemap: [`${baseUrl}/sitemap.xml`],
    host: baseUrl.replace(/^https?:\/\//, ""),
  };
}
