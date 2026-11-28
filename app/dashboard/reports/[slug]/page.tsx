import type { Metadata } from "next";
import { Suspense } from "react";
import { notFound } from "next/navigation";
import { reports } from "@/lib/data/marketing";
import { ReportDetail } from "@/components/reports/ReportDetail";

export function generateStaticParams() {
  return reports.map((report) => ({ slug: report.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const report = reports.find((item) => item.slug === slug);
  return { title: report?.name ?? "Report" };
}

async function ReportBody({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  if (!reports.some((item) => item.slug === slug)) notFound();
  return <ReportDetail slug={slug} />;
}

export default function ReportPage({ params }: { params: Promise<{ slug: string }> }) {
  return (
    <Suspense fallback={<p className="text-sm text-muted-foreground">Loading the sample report…</p>}>
      <ReportBody params={params} />
    </Suspense>
  );
}
