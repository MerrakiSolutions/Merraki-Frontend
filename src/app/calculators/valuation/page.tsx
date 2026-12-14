import type { Metadata } from "next";
import { ValuationCalc } from "@/components/sections/calculators/v2/Calculators";

export const metadata: Metadata = {
  title: "Startup Valuation Calculator",
  description: "A quick business valuation range using discounted cash flow, EBITDA multiple and revenue multiple.",
};

export default function Page() {
  return <ValuationCalc />;
}
