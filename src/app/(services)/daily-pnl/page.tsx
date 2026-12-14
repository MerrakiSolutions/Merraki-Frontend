import type { Metadata } from "next";
import ServiceTemplate from "@/components/sections/services/ServiceTemplate";
import { DAILY_PNL } from "@/components/sections/services/serviceContent";

export const metadata: Metadata = {
  title: "Daily P&L for Ecommerce Brands",
  description: "A daily P&L across Shopify, Amazon, marketplaces and ads. See profit per order, break-even ROAS and SKU profit every morning.",
};

export default function Page() {
  return <ServiceTemplate c={DAILY_PNL} />;
}
