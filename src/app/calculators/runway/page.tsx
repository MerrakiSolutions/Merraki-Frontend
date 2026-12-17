import type { Metadata } from "next";
import { RunwayCalc } from "@/components/sections/calculators/v2/Calculators";
import { pageMeta } from "@/lib/utils/pageMeta";

export const metadata: Metadata = pageMeta(
  "Runway Calculator",
  "How many months of cash do you have? Enter cash, revenue and expenses, including growth, and see when cash runs out.",
  "/calculators/runway",
);

export default function Page() {
  return <RunwayCalc />;
}
