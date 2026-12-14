import SolutionsHub from "@/components/sections/services/SolutionsHub";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Solutions",
  description:
    "Fractional CFO, daily P&L, financial models, valuation and pitch decks for ecommerce brands and SaaS companies.",
};

export default function Solutions() {
  return <SolutionsHub />;
}
