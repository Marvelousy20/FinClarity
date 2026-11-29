"use client";

import { useState } from "react";
import { monthById, NOVEMBER_ID, profitOf, SAMPLE_BUSINESS } from "@/lib/data/demo-finance";
import { formatCompact, formatMoney, formatPercent } from "@/lib/finance/money";
import { marginOf } from "@/lib/data/demo-finance";

const month = monthById(NOVEMBER_ID);
const profit = profitOf(month);

const metrics = [
  {
    id: "revenue",
    label: "Revenue",
    value: formatCompact(month.revenue),
    note: "Customer sales only. A loan or an owner contribution is not included.",
  },
  {
    id: "expenses",
    label: "Expenses",
    value: formatCompact(month.expenses),
    note: "Operating costs. Owner drawings and transfers between accounts are excluded.",
  },
  {
    id: "profit",
    label: "Estimated net profit",
    value: formatCompact(profit),
    note: `Revenue minus operating expenses. Margin ${formatPercent(marginOf(month))}. This is not the bank balance.`,
  },
  {
    id: "cash",
    label: "Cash balance",
    value: formatCompact(month.cash),
    note: "Cash can include money that is not profit. It is shown apart from the profit figure.",
  },
];

export function SampleDashboard() {
  const [active, setActive] = useState(metrics[2].id);
  const selected = metrics.find((metric) => metric.id === active) ?? metrics[2];

  return (
    <div className="border border-foreground/15 bg-surface">
      <div className="flex items-center justify-between gap-3 border-b border-border px-4 py-3">
        <p className="eyebrow text-foreground">Sample briefing · {SAMPLE_BUSINESS}</p>
        <p className="font-mono text-[11px] tracking-[0.14em] text-muted-foreground">NOV 2026</p>
      </div>
      <div className="border-b border-border px-4 py-4">
        <p className="eyebrow">What the analyst would say</p>
        <p className="mt-2 text-sm leading-relaxed text-foreground/85">
          Marketing is 15% of operating costs. Cash covers under a month of expenses. Estimated profit is {formatCompact(profit)}, and it is still an estimate.
        </p>
      </div>
      <div className="grid grid-cols-2">
        {metrics.map((metric) => {
          const isActive = metric.id === active;
          return (
            <button
              key={metric.id}
              type="button"
              onClick={() => setActive(metric.id)}
              aria-pressed={isActive}
              className={`border-b border-r border-border px-4 py-4 text-left transition-colors last:border-r-0 [&:nth-child(2)]:border-r-0 sm:[&:nth-child(2)]:border-r ${
                isActive ? "bg-foreground text-background" : "hover:bg-surface-hover"
              }`}
            >
              <span className={`block text-[11px] uppercase tracking-[0.14em] ${isActive ? "text-background/70" : "text-muted-foreground"}`}>
                {metric.label}
              </span>
              <span className="mt-2 block text-2xl font-medium tracking-[-0.03em] tabular-nums">{metric.value}</span>
            </button>
          );
        })}
      </div>
      <div className="grid gap-3 px-4 py-4 sm:grid-cols-[1fr_auto] sm:items-end">
        <div>
          <p className="eyebrow">Why this number</p>
          <p className="mt-2 text-sm leading-relaxed text-foreground/80">{selected.note}</p>
        </div>
        <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-muted-foreground">
          Full {formatMoney(month.revenue)} revenue
        </p>
      </div>
      <div className="border-t border-border px-4 py-3">
        <svg viewBox="0 0 320 72" className="h-16 w-full" role="img" aria-label="Sample revenue above expenses from June to November">
          {[0, 1, 2, 3, 4].map((line) => (
            <line key={line} x1="0" x2="320" y1={8 + line * 14} y2={8 + line * 14} stroke="rgba(20,28,36,0.08)" />
          ))}
          <polyline
            fill="none"
            stroke="#0d6b52"
            strokeWidth="1.75"
            points="10,48 70,40 130,32 190,36 250,24 310,16"
          />
          <polyline
            fill="none"
            stroke="rgba(20,28,36,0.55)"
            strokeWidth="1.75"
            points="10,56 70,52 130,50 190,46 250,44 310,40"
          />
        </svg>
        <div className="mt-1 flex justify-between font-mono text-[10px] uppercase tracking-[0.14em] text-muted-foreground">
          <span>Jun</span>
          <span className="text-primary">Revenue</span>
          <span>Expenses</span>
          <span>Nov</span>
        </div>
      </div>
    </div>
  );
}
