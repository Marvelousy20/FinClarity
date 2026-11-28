import type { Metadata } from "next";
import { Pricing } from "@/components/sections/Pricing";

export const metadata: Metadata = {
  title: "Pricing",
  description: "Proposed FinClarity plans. Payment is not collected in this demo.",
};

export default function PricingPage() {
  return <Pricing detailed />;
}
