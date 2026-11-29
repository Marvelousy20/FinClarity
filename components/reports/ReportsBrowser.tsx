"use client";

import Link from "next/link";
import { reports } from "@/lib/data/marketing";
import { PageHeader } from "@/components/app/PageHeader";
import { DemoNote } from "@/components/ui/DemoNote";
import { downloadReport } from "@/lib/finance/export";
import { Button } from "@/components/ui/Button";

export function ReportsBrowser() {
  return (
    <div className="grid gap-8">
      <PageHeader
        eyebrow="Briefings"
        title="Write-ups you can act on."
        description="The analyst's reads of the Bloom Fashion sample: profit, cash, costs, and the month in plain language. CSV export downloads the sample tables in this browser. A server PDF or Excel file is not generated."
      />
      <DemoNote>Formal financial statements need accounting records beyond a bank statement. These pages are illustrative.</DemoNote>
      <ul className="divide-y divide-border border border-border bg-surface">
        {reports.map((report) => (
          <li key={report.slug} className="grid gap-4 px-5 py-5 lg:grid-cols-[1fr_auto] lg:items-center">
            <div>
              <h2 className="text-lg font-medium tracking-[-0.02em]">{report.name}</h2>
              <p className="mt-1 max-w-xl text-sm leading-relaxed text-muted-foreground">{report.description}</p>
              <p className="mt-2 text-xs text-muted-foreground">
                {report.period} · {report.generated}
              </p>
            </div>
            <div className="flex flex-wrap gap-2">
              <Button href={`/dashboard/reports/${report.slug}`} variant="secondary" size="sm">
                View
              </Button>
              <Button type="button" size="sm" variant="ghost" onClick={() => downloadReport(report.slug)}>
                Export CSV
              </Button>
            </div>
          </li>
        ))}
      </ul>
      <p className="text-sm text-muted-foreground">
        Forecast export is a note that no forecast model is connected, plus the sample simulator scenario.{" "}
        <Link href="/dashboard/simulator" className="link-underline">
          Open the simulator
        </Link>
      </p>
    </div>
  );
}
