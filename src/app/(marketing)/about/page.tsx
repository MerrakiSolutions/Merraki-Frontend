import type { Metadata } from 'next';
import { AboutPageClient } from '@/components/sections/about/AboutPageClient';
import { pageMeta } from "@/lib/utils/pageMeta";

export const metadata: Metadata = pageMeta(
  "About Merraki",
  "Why Merraki exists, how we work, and a note from founder Parag Bhutani. Financial models, daily P&Ls and fractional CFO support for ecommerce brands and SaaS companies.",
  "/about",
);

export default function AboutPage() {
  return <AboutPageClient />;
}