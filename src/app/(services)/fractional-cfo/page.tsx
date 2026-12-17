import type { Metadata } from "next";
import FractionalCFOPage from "@/components/sections/services/FractionalCFOPage";
import { pageMeta } from "@/lib/utils/pageMeta";

export const metadata: Metadata = pageMeta(
  "Fractional CFO for Ecommerce and SaaS",
  "A part-time CFO for ecommerce brands and SaaS companies: daily P&L, unit economics, cash forecasting and investor reporting. From $1,199 a month.",
  "/fractional-cfo",
);

export default function Page() {
  return <FractionalCFOPage />;
}
