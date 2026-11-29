import type { Metadata } from "next";
import { AdvisorPanel } from "@/components/advisor/AdvisorPanel";

export const metadata: Metadata = { title: "Analyst" };

export default function AdvisorPage() {
  return <AdvisorPanel />;
}
