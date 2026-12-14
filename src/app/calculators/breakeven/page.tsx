import type { Metadata } from "next";
import { BreakevenCalc } from "@/components/sections/calculators/v2/Calculators";

export const metadata: Metadata = {
  title: "Break-even Orders Calculator for Ecommerce",
  description: "How many orders do you need to break even each month? Enter average order value, cost per order and fixed costs.",
};

export default function Page() {
  return <BreakevenCalc />;
}
