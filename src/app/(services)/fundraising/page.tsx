import type { Metadata } from "next";
import ServiceTemplate from "@/components/sections/services/ServiceTemplate";
import { FUNDRAISING } from "@/components/sections/services/serviceContent";

export const metadata: Metadata = {
  title: "Fundraising Support",
  description: " Financial Model, Valuation and Pitch Deck:Investor-ready financial models, valuations and pitch decks for pre-seed and seed ecommerce and SaaS founders.",
};

export default function Page() {
  return <ServiceTemplate c={FUNDRAISING} />;
}
