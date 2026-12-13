import type { Metadata } from "next";
import { HomePageClient } from "@/components/sections/home/HomePageClient";

export const metadata: Metadata = {
  title: { absolute: "Merraki Solutions | Fractional CFO and Financial Models for Ecommerce and SaaS" },
  description:
    "Fractional CFO support, financial models, daily P&Ls and fundraising help for ecommerce and D2C brands and SaaS companies.",
};

export default function HomePage() {
  return <HomePageClient />;
}
