import type { Metadata } from "next";
import { ValuationCalc } from "@/components/sections/calculators/v2/Calculators";
import { pageMeta } from "@/lib/utils/pageMeta";

export const metadata: Metadata = pageMeta(
  "Startup Valuation Calculator",
  "A quick business valuation range using discounted cash flow, EBITDA multiple and revenue multiple.",
  "/calculators/valuation",
);

export default function Page() {
  return <ValuationCalc />;
}
