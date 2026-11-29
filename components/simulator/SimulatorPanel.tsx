"use client";

import { useMemo, useState } from "react";
import { SAMPLE_SIMULATOR, projectProfit } from "@/lib/finance/simulator";
import { formatMoney, formatPercent, formatSigned } from "@/lib/finance/money";
import { PageHeader } from "@/components/app/PageHeader";
import { DemoNote } from "@/components/ui/DemoNote";
import { Button } from "@/components/ui/Button";
import { controlClass } from "@/components/ui/Field";

function parseAmount(value: string) {
  const number = Number(value.replace(/,/g, ""));
  if (!Number.isFinite(number) || number < 0) return 0;
  return number;
}

export function SimulatorPanel() {
  const [growth, setGrowth] = useState(String(SAMPLE_SIMULATOR.growthRate * 100));
  const [salaries, setSalaries] = useState(String(SAMPLE_SIMULATOR.additionalSalaries));
  const [advertising, setAdvertising] = useState(String(SAMPLE_SIMULATOR.additionalAdvertising));
  const [other, setOther] = useState(String(SAMPLE_SIMULATOR.otherAdditionalCosts));

  const result = useMemo(() => {
    const growthRate = Math.min(100, Math.max(0, Number(growth) || 0)) / 100;
    return projectProfit({
      currentRevenue: SAMPLE_SIMULATOR.currentRevenue,
      currentProfit: SAMPLE_SIMULATOR.currentProfit,
      growthRate,
      additionalSalaries: parseAmount(salaries),
      additionalAdvertising: parseAmount(advertising),
      otherAdditionalCosts: parseAmount(other),
    });
  }, [advertising, growth, other, salaries]);

  const growthRate = Math.min(100, Math.max(0, Number(growth) || 0));
  const direction = result.difference === 0 ? "unchanged" : result.difference > 0 ? "higher" : "lower";

  return (
    <div className="grid gap-8">
      <PageHeader
        eyebrow="Decisions"
        title="See what a decision would do to profit."
        description="Try a hire, more advertising, or a change in sales. Projected profit updates from the November sample. This is a scenario, not a forecast and not a guarantee."
      />
      <DemoNote>
        Existing operating costs stay constant. Revenue grows by the rate you set, then the extra costs are deducted. The sample defaults produce a projected profit of ₦815,000.
      </DemoNote>

      <div className="grid gap-px border border-border bg-border lg:grid-cols-12">
        <form
          className="grid gap-5 bg-surface p-5 sm:p-6 lg:col-span-5"
          onSubmit={(event) => event.preventDefault()}
        >
          <label className="grid gap-2 text-sm">
            <span className="flex items-center justify-between">
              Expected revenue growth
              <span className="tabular-nums">{growthRate}%</span>
            </span>
            <input
              type="range"
              min={0}
              max={50}
              value={Math.min(50, growthRate)}
              onChange={(event) => setGrowth(event.target.value)}
              aria-valuetext={`${growthRate} percent`}
            />
            <input
              inputMode="decimal"
              value={growth}
              onChange={(event) => setGrowth(event.target.value)}
              className={controlClass}
              aria-label="Revenue growth percent"
            />
          </label>
          <MoneyField label="Additional salaries" value={salaries} onChange={setSalaries} />
          <MoneyField label="Additional advertising" value={advertising} onChange={setAdvertising} />
          <MoneyField label="Other additional costs" value={other} onChange={setOther} />
          <Button
            type="button"
            variant="secondary"
            onClick={() => {
              setGrowth(String(SAMPLE_SIMULATOR.growthRate * 100));
              setSalaries(String(SAMPLE_SIMULATOR.additionalSalaries));
              setAdvertising(String(SAMPLE_SIMULATOR.additionalAdvertising));
              setOther(String(SAMPLE_SIMULATOR.otherAdditionalCosts));
            }}
          >
            Reset to the sample
          </Button>
        </form>
        <div className="flex flex-col justify-between bg-background p-5 sm:p-8 lg:col-span-7">
          <div>
            <p className="eyebrow">Projected profit</p>
            <p className="mt-3 text-5xl font-medium tracking-[-0.04em] tabular-nums">{formatMoney(result.projectedProfit)}</p>
            <p className="mt-3 text-sm text-muted-foreground">
              {formatMoney(Math.abs(result.difference))} {direction} than the current estimated profit of {formatMoney(SAMPLE_SIMULATOR.currentProfit)}.
            </p>
          </div>
          <dl className="mt-8 grid gap-3 text-sm">
            <Row label="Current revenue" value={formatMoney(SAMPLE_SIMULATOR.currentRevenue)} />
            <Row label="Revenue increase" value={`${formatMoney(SAMPLE_SIMULATOR.currentRevenue)} × ${formatPercent(growthRate / 100)} = ${formatMoney(result.revenueIncrease)}`} />
            <Row label="Additional costs" value={formatMoney(result.additionalCosts)} />
            <Row label="Difference" value={formatSigned(result.difference)} />
          </dl>
          <p className="mt-6 font-mono text-xs leading-relaxed text-muted-foreground">
            {formatMoney(SAMPLE_SIMULATOR.currentProfit)} + {formatMoney(result.revenueIncrease)} − {formatMoney(parseAmount(salaries))} − {formatMoney(parseAmount(advertising))} − {formatMoney(parseAmount(other))} = {formatMoney(result.projectedProfit)}
          </p>
        </div>
      </div>

      <section className="border border-border bg-surface p-5 sm:p-6">
        <h2 className="text-lg font-medium">Assumptions and limits</h2>
        <ul className="mt-3 list-disc space-y-2 pl-5 text-sm leading-relaxed text-muted-foreground">
          <li>Current revenue is ₦2,450,000 and current estimated profit is ₦770,000, from the November sample.</li>
          <li>Costs already in that profit figure stay the same. Only the extra amounts you enter are deducted.</li>
          <li>A real forecast should also consider variable costs, taxes, seasonality and uncertainty.</li>
          <li>Nothing here is a promise of future performance, and no money moves.</li>
        </ul>
      </section>
    </div>
  );
}

function MoneyField({ label, value, onChange }: { label: string; value: string; onChange: (value: string) => void }) {
  return (
    <label className="grid gap-1 text-sm">
      <span>{label}</span>
      <input inputMode="numeric" value={value} onChange={(event) => onChange(event.target.value)} className={controlClass} />
    </label>
  );
}

function Row({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex flex-wrap items-baseline justify-between gap-3 border-t border-border pt-3">
      <dt className="text-muted-foreground">{label}</dt>
      <dd className="tabular-nums">{value}</dd>
    </div>
  );
}
