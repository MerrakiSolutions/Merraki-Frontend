import { notFound } from "next/navigation";
import { BlogPostClient } from "@/components/sections/blog/BlogPostClient";
import { DRAFTS } from "../drafts";

export const metadata = { robots: { index: false, follow: false } };

export default async function DraftPage({ params }: { params: Promise<{ n: string }> }) {
  const { n } = await params;
  const post = DRAFTS[Number(n) - 1];
  if (!post) notFound();
  return <BlogPostClient post={post} />;
}
