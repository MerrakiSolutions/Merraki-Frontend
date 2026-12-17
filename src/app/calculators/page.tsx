import type { Metadata } from "next";
import CalculatorsHub from "@/components/sections/calculators/v2/CalculatorsHub";
import { pageMeta } from "@/lib/utils/pageMeta";

export const metadata: Metadata = pageMeta(
  "Free Financial Calculators for Founders",
  "Free break-even ROAS, runway, break-even, profit margin and valuation calculators for ecommerce and SaaS founders. Results as you type.",
  "/calculators",
);

export default function Page() {
  return <CalculatorsHub />;
}
