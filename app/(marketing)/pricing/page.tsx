import type { Metadata } from "next";
import { Pricing } from "@/components/sections/Pricing";

export const metadata: Metadata = {
  title: "Pricing",
  description: "Free, Business, and Pro pricing for monivvia.",
};

export default function PricingPage() {
  return <Pricing detailed />;
}
