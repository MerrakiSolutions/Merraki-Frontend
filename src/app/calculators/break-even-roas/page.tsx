import type { Metadata } from "next";
import { RoasCalc } from "@/components/sections/calculators/v2/Calculators";
import { pageMeta } from "@/lib/utils/pageMeta";

export const metadata: Metadata = pageMeta(
  "Break-even ROAS Calculator",
  "Find the ROAS your ads need to make money after product cost, shipping, fees and returns.",
  "/calculators/break-even-roas",
);

export default function Page() {
  return <RoasCalc />;
}
