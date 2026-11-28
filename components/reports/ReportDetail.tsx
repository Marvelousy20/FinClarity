"use client";

import Link from "next/link";
import { expenseAmount, expenseBreakdown, marginOf, monthById, profitOf } from "@/lib/data/demo-finance";
import { reports } from "@/lib/data/marketing";
import { SAMPLE_SIMULATOR, projectProfit } from "@/lib/finance/simulator";
import { downloadReport } from "@/lib/finance/export";
import { formatCompact, formatMoney, formatPercent } from "@/lib/finance/money";
import { PageHeader } from "@/components/app/PageHeader";
import { DemoNote } from "@/components/ui/DemoNote";
import { Button } from "@/components/ui/Button";

const november = monthById("2026-11");
const profit = profitOf(november);

export function ReportDetail({ slug }: { slug: string }) {
  const report = reports.find((item) => item.slug === slug);
  if (!report) return null;
  const scenario = projectProfit(SAMPLE_SIMULATOR);

  return (
    <article data-report className="grid gap-8">
      <PageHeader eyebrow={report.period} title={report.name} description={report.description} />
      <DemoNote>{report.generated}. A formal statement needs records beyond this bank-statement sample.</DemoNote>
      <div className="flex flex-wrap gap-2 print:hidden">
        <Button type="button" onClick={() => downloadReport(slug)}>
          Export CSV
        </Button>
        <Button type="button" variant="secondary" onClick={() => window.print()}>
          Print or save as PDF
        </Button>
        <Button href="/dashboard/reports" variant="ghost">
          All reports
        </Button>
      </div>

      {slug === "profit-and-loss" ? (
        <Table
          rows={[
            ["Revenue", formatMoney(november.revenue)],
            ...expenseBreakdown.map((slice) => [slice.category, formatMoney(expenseAmount(slice.percent))]),
            ["Operating expenses", formatMoney(november.expenses)],
            ["Estimated net profit", formatMoney(profit)],
            ["Estimated margin", formatPercent(marginOf(november))],
          ]}
        />
      ) : null}

      {slug === "cash-flow" ? (
        <div className="grid gap-4 border border-border bg-surface p-5 text-sm leading-relaxed">
          <p>Cash at the end of the November sample is {formatMoney(november.cash)}.</p>
          <p>
            An opening balance is not in the sample, so this is not a completed cash flow statement. The review set also contains movements that change cash without changing profit: an owner withdrawal, a transfer to savings, a loan drawdown and an owner contribution. Those lines are examples, not the full statement of 142 rows.
          </p>
          <p>Do not subtract them from estimated profit. They are already outside it when they are categorised correctly.</p>
        </div>
      ) : null}

      {slug === "expense-analysis" ? (
        <Table
          rows={[
            ...expenseBreakdown.map((slice) => [
              slice.category,
              `${slice.percent}%`,
              formatMoney(expenseAmount(slice.percent, november.expenses)),
            ]),
            ["Total", "100%", formatMoney(november.expenses)],
          ]}
        />
      ) : null}

      {slug === "monthly-review" ? (
        <div className="grid gap-4 border border-border bg-surface p-5 sm:p-8">
          <p className="text-2xl font-medium tracking-[-0.03em]">Bloom Fashion, November 2026</p>
          <dl className="grid gap-px border border-border bg-border sm:grid-cols-4">
            {[
              ["Revenue", formatCompact(november.revenue)],
              ["Expenses", formatCompact(november.expenses)],
              ["Estimated profit", formatCompact(profit)],
              ["Margin", formatPercent(marginOf(november))],
            ].map(([label, value]) => (
              <div key={label} className="bg-background px-4 py-4">
                <dt className="text-xs text-muted-foreground">{label}</dt>
                <dd className="mt-2 text-xl font-medium tabular-nums">{value}</dd>
              </div>
            ))}
          </dl>
          <p className="max-w-2xl text-sm leading-relaxed text-muted-foreground">
            Review marketing efficiency before spending more on ads. Marketing is 15% of sample operating expenses. Also look at working capital: sample cash covers under a month of those expenses. Confirm uncategorised lines before treating the margin as settled.
          </p>
        </div>
      ) : null}

      {slug === "financial-forecast" ? (
        <div className="grid gap-4 border border-border bg-surface p-5 text-sm leading-relaxed">
          <p>A forecast model is not connected. There is no generated prediction on this page.</p>
          <p>
            The decision simulator can show one scenario from the November sample. With 10% revenue growth, ₦150,000 of extra salaries, ₦50,000 of extra advertising and no other extra cost, projected profit is {formatMoney(scenario.projectedProfit)}.
          </p>
          <Link href="/dashboard/simulator" className="link-underline font-medium">
            Edit that scenario
          </Link>
        </div>
      ) : null}

      <p className="max-w-2xl text-sm leading-relaxed text-muted-foreground">
        Owner drawings, loans, transfers and personal spending are not operating expenses. Estimated figures from incomplete records are not audited financial statements.
      </p>
    </article>
  );
}

function Table({ rows }: { rows: string[][] }) {
  return (
    <div className="overflow-x-auto border border-border bg-surface">
      <table className="w-full min-w-[320px] text-left text-sm">
        <tbody>
          {rows.map((row) => (
            <tr key={row.join("-")} className="border-b border-border last:border-b-0">
              {row.map((cell, index) => (
                <td key={`${cell}-${index}`} className={index === 0 ? "px-4 py-3 font-medium" : "px-4 py-3 text-right tabular-nums"}>
                  {cell}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
