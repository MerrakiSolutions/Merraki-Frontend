import type { MetadataRoute } from "next";
import { LOCAL_POSTS } from "@/content/blog/posts";

const BASE_URL = "https://www.merrakisolutions.com";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes: MetadataRoute.Sitemap = [
    {
      url: BASE_URL,
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 1.0,
    },
    {
      url: `${BASE_URL}/calculators`,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 0.9,
    },
    {
      url: `${BASE_URL}/founder-test`,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 0.88,
    },
    {
      url: `${BASE_URL}/blog`,
      lastModified: new Date(),
      changeFrequency: "daily",
      priority: 0.85,
    },
    {
      url: `${BASE_URL}/about`,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${BASE_URL}/book-consultation`,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 0.85,
    },
  ];

  const morePages: [string, number][] = [
    ["/solutions", 0.9],
    ["/Financial-Modelling", 0.9],
    ["/VirtualCFO", 0.9],
    ["/Valuation", 0.8],
    ["/PitchDeck", 0.8],
    ["/DataAnalysis", 0.8],
    ["/pricing", 0.8],
    ["/calculators/breakeven", 0.7],
    ["/calculators/margins", 0.7],
    ["/calculators/runway", 0.7],
    ["/calculators/valuation", 0.7],
    ["/careers", 0.4],
    ["/privacy", 0.2],
    ["/terms", 0.2],
    ["/refunds", 0.2],
  ];
  const otherRoutes: MetadataRoute.Sitemap = morePages.map(([path, priority]) => ({
    url: `${BASE_URL}${path}`,
    lastModified: new Date(),
    changeFrequency: "monthly",
    priority,
  }));

  const blogRoutes: MetadataRoute.Sitemap = LOCAL_POSTS.map((p) => ({
    url: `${BASE_URL}/blog/${p.slug}`,
    lastModified: new Date(p.publishedAt ?? p.createdAt),
    changeFrequency: "monthly",
    priority: 0.7,
  }));

  return [...staticRoutes, ...otherRoutes, ...blogRoutes];
}
