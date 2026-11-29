import type { Metadata } from "next";
import { Overview } from "@/components/app/Overview";

export const metadata: Metadata = { title: "Briefing" };

export default function DashboardPage() {
  return <Overview />;
}
