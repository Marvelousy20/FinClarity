import { expenseAmount } from "@/lib/data/demo-finance";
import type { ExpenseSlice } from "@/lib/types";
import { formatMoney } from "@/lib/finance/money";

export function ExpenseBreakdown({ slices, total }: { slices: ExpenseSlice[]; total: number }) {
  const sum = slices.reduce((totalPercent, slice) => totalPercent + slice.percent, 0);
  return (
    <div>
      <p className="text-sm text-muted-foreground">Category mix totals {sum}%.</p>
      <ul className="mt-5 space-y-4">
        {slices.map((slice) => (
          <li key={slice.category}>
            <div className="flex items-baseline justify-between gap-3 text-sm">
              <span>{slice.category}</span>
              <span className="tabular-nums text-muted-foreground">
                {slice.percent}% · {formatMoney(expenseAmount(slice.percent, total))}
              </span>
            </div>
            <div className="mt-2 h-1.5 bg-muted" role="img" aria-label={`${slice.category} ${slice.percent} percent`}>
              <div className="h-full bg-foreground/80" style={{ width: `${slice.percent}%` }} />
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
