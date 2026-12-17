import SolutionsHub from "@/components/sections/services/SolutionsHub";
import type { Metadata } from "next";
import { pageMeta } from "@/lib/utils/pageMeta";

export const metadata: Metadata = pageMeta(
  "Solutions",
  "Fractional CFO, daily P&L, financial models, valuation and pitch decks for ecommerce brands and SaaS companies.",
  "/solutions",
);

export default function Solutions() {
  return <SolutionsHub />;
}
