import type { Metadata } from "next";
import { LtvCalc } from "@/components/sections/calculators/v2/Calculators";
import { pageMeta } from "@/lib/utils/pageMeta";

export const metadata: Metadata = pageMeta(
  "Customer LTV to CAC Calculator for Ecommerce",
  "Work out customer lifetime value, LTV to CAC ratio and payback for your ecommerce store.",
  "/calculators/ltv",
);

export default function Page() {
  return <LtvCalc />;
}
