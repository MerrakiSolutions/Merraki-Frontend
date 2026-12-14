import type { Metadata } from "next";
import { BreakevenCalc } from "@/components/sections/calculators/v2/Calculators";

export const metadata: Metadata = {
  title: "Break-even Calculator",
  description: "How many sales do you need to break even each month? Enter price, cost per unit and fixed costs.",
};

export default function Page() {
  return <BreakevenCalc />;
}
