import type { Metadata } from "next";
import { MarginCalc } from "@/components/sections/calculators/v2/Calculators";
import { pageMeta } from "@/lib/utils/pageMeta";

export const metadata: Metadata = pageMeta(
  "Ecommerce Profit Margin Calculator",
  "See gross margin, margin after shipping and ads, and net margin for your store.",
  "/calculators/margins",
);

export default function Page() {
  return <MarginCalc />;
}
