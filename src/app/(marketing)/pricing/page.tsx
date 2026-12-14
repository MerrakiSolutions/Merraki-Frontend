import PlansPage from "@/components/sections/pricing/PlansPage";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Plans and Pricing",
  description:
    "Monthly fractional CFO plans for ecommerce and SaaS from $1,200 a month, plus one-time daily P&L, financial model, valuation and pitch deck projects.",
};

export default function PricingPage() {
  return <PlansPage />;
}
