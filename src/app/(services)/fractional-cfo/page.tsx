import type { Metadata } from "next";
import FractionalCFOPage from "@/components/sections/services/FractionalCFOPage";

export const metadata: Metadata = {
  title: "Fractional CFO for Ecommerce and SaaS",
  description:
    "A part-time CFO for ecommerce brands and SaaS companies: daily P&L, unit economics, cash forecasting and investor reporting. From $1,199 a month.",
};

export default function Page() {
  return <FractionalCFOPage />;
}
