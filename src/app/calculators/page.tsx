import type { Metadata } from "next";
import CalculatorsHub from "@/components/sections/calculators/v2/CalculatorsHub";

export const metadata: Metadata = {
  title: "Free Financial Calculators for Founders",
  description: "Free break-even ROAS, runway, break-even, profit margin and valuation calculators for ecommerce and SaaS founders. Results as you type.",
};

export default function Page() {
  return <CalculatorsHub />;
}
