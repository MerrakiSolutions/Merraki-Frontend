import type { Metadata } from "next";
import { LtvCalc } from "@/components/sections/calculators/v2/Calculators";

export const metadata: Metadata = {
  title: "Customer LTV to CAC Calculator for Ecommerce",
  description: "Work out customer lifetime value, LTV to CAC ratio and payback for your ecommerce store.",
};

export default function Page() {
  return <LtvCalc />;
}
