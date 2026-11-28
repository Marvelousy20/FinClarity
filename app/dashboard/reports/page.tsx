import type { Metadata } from "next";
import { ReportsBrowser } from "@/components/reports/ReportsBrowser";

export const metadata: Metadata = { title: "Reports" };

export default function ReportsPage() {
  return <ReportsBrowser />;
}
