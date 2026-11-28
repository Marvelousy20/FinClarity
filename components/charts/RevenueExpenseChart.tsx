"use client";

import { useState } from "react";
import { monthlySeries } from "@/lib/data/demo-finance";
import type { MonthPoint } from "@/lib/types";
import { formatCompact, formatMoney } from "@/lib/finance/money";

export function RevenueExpenseChart({ series = monthlySeries, activeId }: { series?: MonthPoint[]; activeId: string }) {
  const [focus, setFocus] = useState<string | null>(null);
  const width = 640;
  const height = 260;
  const pad = { left: 52, right: 8, top: 12, bottom: 32 };
  const innerW = width - pad.left - pad.right;
  const innerH = height - pad.top - pad.bottom;
  const max = Math.max(...series.map((month) => Math.max(month.revenue, month.expenses)));
  const group = innerW / series.length;
  const focused = series.find((month) => month.id === (focus ?? activeId)) ?? series[series.length - 1];

  const y = (value: number) => pad.top + innerH - (value / max) * innerH;
  const ticks = [0, max / 2, max];

  return (
    <div>
      <svg viewBox={`0 0 ${width} ${height}`} className="h-auto w-full" role="img" aria-label="Monthly revenue and operating expenses, June to November 2026, illustrative">
        {ticks.map((tick) => (
          <g key={tick}>
            <line x1={pad.left} x2={width - pad.right} y1={y(tick)} y2={y(tick)} stroke="rgba(20,28,36,0.12)" />
            <text x={pad.left - 8} y={y(tick) + 4} textAnchor="end" className="fill-muted-foreground" fontSize="11" fontFamily="var(--font-geist-mono), monospace">
              {formatCompact(tick)}
            </text>
          </g>
        ))}
        {series.map((month, index) => {
          const cx = pad.left + group * index + group / 2;
          const selected = month.id === (focus ?? activeId);
          const barW = 12;
          return (
            <g
              key={month.id}
              tabIndex={0}
              role="button"
              aria-label={`${month.label}: revenue ${formatMoney(month.revenue)}, expenses ${formatMoney(month.expenses)}`}
              onMouseEnter={() => setFocus(month.id)}
              onMouseLeave={() => setFocus(null)}
              onFocus={() => setFocus(month.id)}
              onBlur={() => setFocus(null)}
              className="cursor-pointer outline-none"
            >
              <rect x={cx - group / 2} y={pad.top} width={group} height={innerH} fill={selected ? "rgba(20,28,36,0.04)" : "transparent"} />
              <rect x={cx - barW - 2} y={y(month.revenue)} width={barW} height={pad.top + innerH - y(month.revenue)} fill="#0d6b52" />
              <rect x={cx + 2} y={y(month.expenses)} width={barW} height={pad.top + innerH - y(month.expenses)} fill="rgba(20,28,36,0.45)" />
              <text x={cx} y={height - 10} textAnchor="middle" fontSize="11" fontFamily="var(--font-geist-mono), monospace" className="fill-muted-foreground">
                {month.short}
              </text>
            </g>
          );
        })}
      </svg>
      <div className="mt-3 flex flex-wrap items-center gap-4 text-sm" aria-live="polite">
        <span className="inline-flex items-center gap-2">
          <span className="size-2 bg-primary" aria-hidden />
          Revenue
        </span>
        <span className="inline-flex items-center gap-2">
          <span className="size-2 bg-foreground/45" aria-hidden />
          Expenses
        </span>
        <span className="text-muted-foreground">
          {focused.label}: revenue {formatMoney(focused.revenue)}, expenses {formatMoney(focused.expenses)}
        </span>
      </div>
      <table className="sr-only">
        <caption>Illustrative monthly revenue and expenses</caption>
        <thead>
          <tr>
            <th>Month</th>
            <th>Revenue</th>
            <th>Expenses</th>
          </tr>
        </thead>
        <tbody>
          {series.map((month) => (
            <tr key={month.id}>
              <td>{month.label}</td>
              <td>{formatMoney(month.revenue)}</td>
              <td>{formatMoney(month.expenses)}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
