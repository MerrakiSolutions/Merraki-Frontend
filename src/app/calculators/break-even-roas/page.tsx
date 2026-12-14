import type { Metadata } from "next";
import { RoasCalc } from "@/components/sections/calculators/v2/Calculators";

export const metadata: Metadata = {
  title: "Break-even ROAS Calculator",
  description: "Find the ROAS your ads need to make money after product cost, shipping, fees and returns.",
};

export default function Page() {
  return <RoasCalc />;
}
