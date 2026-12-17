import type { Metadata } from 'next';
import { BookConsultationClient } from '@/components/sections/consultation/BookConsultationClient';
import { pageMeta } from "@/lib/utils/pageMeta";

export const metadata: Metadata = pageMeta(
  "Book a Free Call",
  "Book a free 30-minute call with a Merraki finance expert. For ecommerce and D2C brands and SaaS companies: profit, cash, fundraising and financial models.",
  "/book-consultation",
);

export default function BookConsultationPage() {
  return <BookConsultationClient />;
}