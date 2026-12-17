import { Metadata } from "next";
import { Suspense } from "react";
import { getBlogPosts, getBlogCategories } from "@/lib/api/blog";
import { BlogPageClient } from "@/components/sections/blog/BlogPageClient";
import { pageMeta } from "@/lib/utils/pageMeta";

export const metadata: Metadata = pageMeta(
  "Blog: Finance Guides for Ecommerce and SaaS Founders",
  "Practical finance guides for ecommerce, D2C and SaaS founders: unit economics, ROAS, profit per order, cash and fundraising.",
  "/blog",
);

// Built ahead of time and refreshed every 60 seconds. Filtering, search and
// paging happen in the browser, so the page itself can be served from cache.
export const revalidate = 60;

export default async function BlogPage() {
  const [{ posts }, categories] = await Promise.all([
    getBlogPosts({ page: 1, limit: 100, sort: "newest" }),
    getBlogCategories(),
  ]);

  return (
    <Suspense fallback={null}>
      <BlogPageClient allPosts={posts} categories={categories} />
    </Suspense>
  );
}
