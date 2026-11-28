import { expenseAmount, expenseBreakdown, marginOf, monthById, profitOf } from "@/lib/data/demo-finance";
import { SAMPLE_SIMULATOR, projectProfit } from "@/lib/finance/simulator";
import { formatCompact, formatMoney, formatPercent } from "@/lib/finance/money";

const november = monthById("2026-11");

function csvCell(value: string) {
  return `"${value.replaceAll('"', '""')}"`;
}

export function reportRows(slug: string): string[][] {
  const profit = profitOf(november);
  if (slug === "profit-and-loss") {
    return [
      ["Bloom Fashion", "Profit and loss", "November 2026", "Illustrative"],
      ["Revenue", formatMoney(november.revenue)],
      ...expenseBreakdown.map((slice) => [slice.category, formatMoney(expenseAmount(slice.percent, november.expenses))]),
      ["Operating expenses", formatMoney(november.expenses)],
      ["Estimated net profit", formatMoney(profit)],
      ["Estimated margin", formatPercent(marginOf(november))],
    ];
  }
  if (slug === "cash-flow") {
    return [
      ["Bloom Fashion", "Cash note", "November 2026", "Illustrative"],
      ["Cash at period end", formatMoney(november.cash)],
      ["Opening balance", "Not in the sample"],
      ["Note", "A full cash flow statement cannot be completed from this sample."],
    ];
  }
  if (slug === "expense-analysis") {
    return [
      ["Bloom Fashion", "Expense analysis", "November 2026", "Illustrative"],
      ...expenseBreakdown.map((slice) => [slice.category, `${slice.percent}%`, formatMoney(expenseAmount(slice.percent, november.expenses))]),
      ["Total", "100%", formatMoney(november.expenses)],
    ];
  }
  if (slug === "monthly-review") {
    return [
      ["Bloom Fashion", "Monthly business review", "November 2026", "Illustrative"],
      ["Revenue", formatCompact(november.revenue)],
      ["Expenses", formatCompact(november.expenses)],
      ["Estimated profit", formatCompact(profit)],
      ["Margin", formatPercent(marginOf(november))],
      ["Watch", "Marketing efficiency and working capital"],
    ];
  }
  const scenario = projectProfit(SAMPLE_SIMULATOR);
  return [
    ["Bloom Fashion", "Forecast", "Not generated"],
    ["Status", "No forecast model is connected"],
    ["Sample scenario projected profit", formatMoney(scenario.projectedProfit)],
    ["Assumption", "Existing costs constant, revenue +10%, then extra costs deducted"],
  ];
}

export function downloadReport(slug: string) {
  const rows = reportRows(slug);
  const csv = rows.map((row) => row.map(csvCell).join(",")).join("\n");
  const blob = new Blob([csv], { type: "text/csv;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = `bloom-fashion-${slug}.csv`;
  document.body.appendChild(link);
  link.click();
  link.remove();
  URL.revokeObjectURL(url);
}
