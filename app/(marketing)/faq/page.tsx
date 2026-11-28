import type { Metadata } from "next";
import { FAQ } from "@/components/sections/FAQ";

export const metadata: Metadata = {
  title: "FAQ",
  description: "Answers about FinClarity, records, privacy and money movement.",
};

export default function FaqPage() {
  return <FAQ />;
}
