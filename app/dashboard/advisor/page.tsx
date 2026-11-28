import type { Metadata } from "next";
import { AdvisorPanel } from "@/components/advisor/AdvisorPanel";

export const metadata: Metadata = { title: "AI advisor" };

export default function AdvisorPage() {
  return <AdvisorPanel />;
}
