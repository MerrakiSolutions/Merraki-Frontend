import type { Metadata } from "next";
import ServiceTemplate from "@/components/sections/services/ServiceTemplate";
import { FUNDRAISING } from "@/components/sections/services/serviceContent";
import { pageMeta } from "@/lib/utils/pageMeta";

export const metadata: Metadata = pageMeta(
  "Fundraising Support",
  "Investor-ready financial models, valuations and pitch decks for pre-seed and seed ecommerce and SaaS founders.",
  "/fundraising",
);

export default function Page() {
  return <ServiceTemplate c={FUNDRAISING} />;
}
