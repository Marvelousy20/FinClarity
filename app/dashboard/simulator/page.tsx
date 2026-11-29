import type { Metadata } from "next";
import { SimulatorPanel } from "@/components/simulator/SimulatorPanel";

export const metadata: Metadata = { title: "Decisions" };

export default function SimulatorPage() {
  return <SimulatorPanel />;
}
