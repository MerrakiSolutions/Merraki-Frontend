import type { Metadata } from "next";
import { MarginCalc } from "@/components/sections/calculators/v2/Calculators";

export const metadata: Metadata = {
  title: "Ecommerce Profit Margin Calculator",
  description: "See gross margin, margin after shipping and ads, and net margin for your store.",
};

export default function Page() {
  return <MarginCalc />;
}
