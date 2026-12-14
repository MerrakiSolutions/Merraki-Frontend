import type { Metadata } from "next";
import { RunwayCalc } from "@/components/sections/calculators/v2/Calculators";

export const metadata: Metadata = {
  title: "Runway Calculator",
  description: "How many months of cash do you have? Enter cash, revenue and expenses, including growth, and see when cash runs out.",
};

export default function Page() {
  return <RunwayCalc />;
}
