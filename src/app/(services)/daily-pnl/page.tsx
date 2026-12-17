import type { Metadata } from "next";
import ServiceTemplate from "@/components/sections/services/ServiceTemplate";
import { DAILY_PNL } from "@/components/sections/services/serviceContent";
import { pageMeta } from "@/lib/utils/pageMeta";

export const metadata: Metadata = pageMeta(
  "Daily P&L for Ecommerce Brands",
  "A daily P&L across Shopify, Amazon, marketplaces and ads. See profit per order, break-even ROAS and SKU profit every morning.",
  "/daily-pnl",
);

export default function Page() {
  return <ServiceTemplate c={DAILY_PNL} />;
}
