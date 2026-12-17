import PlansPage from "@/components/sections/pricing/PlansPage";
import type { Metadata } from "next";
import { pageMeta } from "@/lib/utils/pageMeta";

export const metadata: Metadata = pageMeta(
  "Plans and Pricing",
  "Monthly fractional CFO plans for ecommerce and SaaS from $1,199 a month, plus one-time daily P&L, financial model, valuation and pitch deck projects.",
  "/pricing",
);

export default function PricingPage() {
  return <PlansPage />;
}
