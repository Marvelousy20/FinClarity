"use client";

import Link from "next/link";
import {
  NOVEMBER_ID,
  SAMPLE_DISCLAIMER,
  expenseBreakdown,
  insights,
  marginOf,
  monthById,
  monthlySeries,
  outstandingInvoices,
  profitOf,
  recurringCosts,
} from "@/lib/data/demo-finance";
import { useDemo } from "@/lib/demo/store";
import { formatMoney, formatPercent, formatSigned } from "@/lib/finance/money";
import { PageHeader } from "@/components/app/PageHeader";
import { DemoNote } from "@/components/ui/DemoNote";
import { Card } from "@/components/ui/Card";
import { RevenueExpenseChart } from "@/components/charts/RevenueExpenseChart";
import { ExpenseBreakdown } from "@/components/charts/ExpenseBreakdown";

function changeLabel(current: number, previous: number | undefined, noun: string) {
  if (previous === undefined) return null;
  const diff = current - previous;
  if (diff === 0) return `${noun} matches the previous month`;
  const direction = diff > 0 ? "higher" : "lower";
  return `${formatMoney(Math.abs(diff))} ${direction} than the previous month`;
}

export function Overview() {
  const demo = useDemo();
  const month = monthById(demo.periodId);
  const index = monthlySeries.findIndex((item) => item.id === month.id);
  const previous = index > 0 ? monthlySeries[index - 1] : undefined;
  const profit = profitOf(month);
  const margin = marginOf(month);
  const confirmed = demo.transactions.filter((transaction) => transaction.status === "confirmed" || transaction.status === "personal").length;
  const needsReview = demo.transactions.filter((transaction) => transaction.status === "needs_review").length;
  const isNovember = month.id === NOVEMBER_ID;
  const coverage = month.expenses === 0 ? 0 : month.cash / month.expenses;

  const metrics = [
    {
      label: "Total revenue",
      value: formatMoney(month.revenue),
      definition: "Sales only. Loans and owner contributions are excluded.",
      note: changeLabel(month.revenue, previous?.revenue, "Revenue"),
    },
    {
      label: "Total expenses",
      value: formatMoney(month.expenses),
      definition: "Operating costs. Drawings and transfers are excluded.",
      note: changeLabel(month.expenses, previous?.expenses, "Expenses"),
    },
    {
      label: "Estimated net profit",
      value: formatMoney(profit),
      definition: "Revenue minus operating expenses. Not the bank balance.",
      note: changeLabel(profit, previous ? profitOf(previous) : undefined, "Estimated profit"),
    },
    {
      label: "Cash balance",
      value: formatMoney(month.cash),
      definition: "Cash can include money that is not profit.",
      note: changeLabel(month.cash, previous?.cash, "Cash"),
    },
    {
      label: "Profit margin",
      value: formatPercent(margin),
      definition: "Estimated profit divided by revenue.",
      note: previous
        ? `${formatPercent(Math.abs(margin - marginOf(previous)))} ${margin >= marginOf(previous) ? "higher" : "lower"} than the previous month`
        : null,
    },
  ];

  return (
    <div className="grid gap-8">
      <PageHeader
        eyebrow={month.label}
        title={`${demo.profile.name || "Business"} briefing`}
        description="What this month is saying, then the figures behind it. Profit, cash and revenue stay separate, so a fuller bank balance is not read as a better month."
      />
      <DemoNote>{SAMPLE_DISCLAIMER}</DemoNote>

      <div className="flex flex-wrap items-center gap-3">
        <label className="inline-flex items-center gap-2 text-sm">
          <input
            type="checkbox"
            checked={demo.compare}
            onChange={(event) => demo.setCompare(event.target.checked)}
            className="size-4 accent-[var(--primary)]"
          />
          Compare with the previous month
        </label>
        <Link href="/dashboard/import?status=needs_review" className="link-underline text-sm">
          {needsReview} lines the analyst is unsure about
        </Link>
      </div>

      <section aria-label="What the analyst would say" className="grid gap-4 lg:grid-cols-3">
        {insights.map((insight) => (
          <Card key={insight.id} className="flex flex-col p-5">
            <p className="eyebrow">Analyst · sample</p>
            <h2 className="mt-3 text-lg font-medium tracking-[-0.02em]">{insight.title}</h2>
            <p className="mt-2 flex-1 text-sm leading-relaxed text-muted-foreground">{insight.body}</p>
            <p className="mt-4 text-xs text-muted-foreground">Source: {insight.source}</p>
            <Link href={insight.href} className="link-underline mt-3 text-sm font-medium">
              See the figures behind this
            </Link>
          </Card>
        ))}
      </section>

      <section aria-label="Figures behind the briefing" className="grid gap-px border border-border bg-border sm:grid-cols-2 xl:grid-cols-5">
        {metrics.map((metric) => (
          <article key={metric.label} className="bg-surface p-4 sm:p-5">
            <h2 className="text-sm text-muted-foreground">{metric.label}</h2>
            <p className="mt-3 text-2xl font-medium tracking-[-0.03em] tabular-nums">{metric.value}</p>
            <p className="mt-2 text-xs leading-relaxed text-muted-foreground">{metric.definition}</p>
            {demo.compare && metric.note ? <p className="mt-1 text-xs leading-relaxed text-foreground/80">{metric.note}</p> : null}
          </article>
        ))}
      </section>

      <section className="grid gap-px border border-border bg-border lg:grid-cols-5">
        <Card className="p-5 lg:col-span-3">
          <h2 className="text-lg font-medium tracking-[-0.02em]">Revenue and expenses</h2>
          <p className="mt-1 text-sm text-muted-foreground">June through November. Hover or focus a month. Not a connected bank feed.</p>
          <div className="mt-6">
            <RevenueExpenseChart activeId={month.id} />
          </div>
        </Card>
        <Card className="p-5 lg:col-span-2">
          <h2 className="text-lg font-medium tracking-[-0.02em]">Where the money goes</h2>
          {isNovember ? (
            <div className="mt-4">
              <ExpenseBreakdown slices={expenseBreakdown} total={month.expenses} />
            </div>
          ) : (
            <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
              The category split is part of the November sample only. Switch the period back to November 2026 to see it. Totals above still follow the selected month.
            </p>
          )}
        </Card>
      </section>

      <section className="grid gap-px border border-border bg-border lg:grid-cols-3">
        <Card className="p-5">
          <h2 className="text-lg font-medium">Outstanding invoices</h2>
          <p className="mt-1 text-sm text-muted-foreground">Illustrative. Not collected from an invoicing tool.</p>
          <ul className="mt-4 divide-y divide-border">
            {outstandingInvoices.map((invoice) => (
              <li key={invoice.id} className="flex items-baseline justify-between gap-3 py-3 text-sm">
                <span>
                  <span className="block font-medium">{invoice.party}</span>
                  <span className="text-muted-foreground">Due {invoice.due} · {invoice.state}</span>
                </span>
                <span className="tabular-nums">{formatMoney(invoice.amount)}</span>
              </li>
            ))}
          </ul>
        </Card>
        <Card className="p-5">
          <h2 className="text-lg font-medium">Recurring costs</h2>
          <p className="mt-1 text-sm text-muted-foreground">Illustrative monthly commitments inside the sample.</p>
          <ul className="mt-4 divide-y divide-border">
            {recurringCosts.map((cost) => (
              <li key={cost.id} className="flex items-baseline justify-between gap-3 py-3 text-sm">
                <span>
                  <span className="block font-medium">{cost.name}</span>
                  <span className="text-muted-foreground">{cost.cadence}</span>
                </span>
                <span className="tabular-nums">{formatMoney(cost.amount)}</span>
              </li>
            ))}
          </ul>
        </Card>
        <Card className="p-5">
          <h2 className="text-lg font-medium">Financial health</h2>
          <dl className="mt-4 space-y-4 text-sm">
            <div>
              <dt className="text-muted-foreground">Estimated margin</dt>
              <dd className="mt-1 text-lg font-medium tabular-nums">{formatPercent(margin)}</dd>
            </div>
            <div>
              <dt className="text-muted-foreground">Cash against one month of operating expenses</dt>
              <dd className="mt-1 leading-relaxed">
                About {coverage.toFixed(1)} months. Sample cash {formatMoney(month.cash)} versus expenses {formatMoney(month.expenses)}.
              </dd>
            </div>
            <div>
              <dt className="text-muted-foreground">Lines still open</dt>
              <dd className="mt-1">
                The analyst is waiting on {needsReview} of {demo.transactions.length} sample lines. {confirmed} are already confirmed or marked personal.
              </dd>
            </div>
            <div>
              <dt className="text-muted-foreground">Profit versus previous month</dt>
              <dd className="mt-1">{previous ? formatSigned(profit - profitOf(previous)) : "No earlier month in the sample."}</dd>
            </div>
          </dl>
        </Card>
      </section>
    </div>
  );
}
