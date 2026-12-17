import type { Metadata } from "next";
import { BreakevenCalc } from "@/components/sections/calculators/v2/Calculators";
import { pageMeta } from "@/lib/utils/pageMeta";

export const metadata: Metadata = pageMeta(
  "Break-even Orders Calculator for Ecommerce",
  "How many orders do you need to break even each month? Enter average order value, cost per order and fixed costs.",
  "/calculators/breakeven",
);

export default function Page() {
  return <BreakevenCalc />;
}
