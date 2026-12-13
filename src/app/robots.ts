import type { MetadataRoute } from "next";

const BASE_URL = "https://www.merrakisolutions.com";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow: [
          "/checkout",
          "/processing",
          "/success",
          "/failure",
          "/founder-test/results/",
          "/api/",
        ],
      },
    ],
    sitemap: `${BASE_URL}/sitemap.xml`,
    host: BASE_URL,
  };
}
