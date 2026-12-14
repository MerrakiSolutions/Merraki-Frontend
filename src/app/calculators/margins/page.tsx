import type { Metadata } from "next";
import { MarginCalc } from "@/components/sections/calculators/v2/Calculators";

export const metadata: Metadata = {
  title: "Profit Margin Calculator",
  description: "Calculate gross, operating and net profit margin from your revenue and costs.",
};

export default function Page() {
  return <MarginCalc />;
}
