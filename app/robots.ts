import type { MetadataRoute } from "next";

const SITE_URL = "https://mellowmigraine.com";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
      },
    ],
    sitemap: `${SITE_URL}/sitemap.xml`,
    host: SITE_URL,
  };
}

// Static export: the file is written at build time.
export const dynamic = "force-static";
