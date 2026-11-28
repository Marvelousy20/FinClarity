import type { Metadata } from "next";
import { ExpertsPage } from "@/components/experts/ExpertsPage";

export const metadata: Metadata = { title: "Experts" };

export default function Page() {
  return <ExpertsPage />;
}
