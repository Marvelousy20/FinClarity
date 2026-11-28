"use client";

import { useState } from "react";
import { plans, pricingNote } from "@/lib/data/marketing";
import { formatMoney } from "@/lib/finance/money";
import { Container } from "@/components/ui/Container";
import { SectionIntro } from "@/components/ui/SectionIntro";
import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";

export function Pricing({ detailed = false }: { detailed?: boolean }) {
  const [annual, setAnnual] = useState(false);

  return (
    <section id="pricing" className="border-b border-border py-20 sm:py-28 lg:py-36">
      <Container>
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <SectionIntro
            index="08"
            label="Pricing hypothesis"
            title="Three proposed plans. No payment is taken here."
            description={pricingNote}
          />
          <div className="flex w-fit border border-border" role="group" aria-label="Billing period">
            <button
              type="button"
              aria-pressed={!annual}
              onClick={() => setAnnual(false)}
              className={`px-4 py-2 text-sm ${annual ? "text-muted-foreground" : "bg-foreground text-background"}`}
            >
              Monthly
            </button>
            <button
              type="button"
              aria-pressed={annual}
              onClick={() => setAnnual(true)}
              className={`px-4 py-2 text-sm ${annual ? "bg-foreground text-background" : "text-muted-foreground"}`}
            >
              12 months
            </button>
          </div>
        </div>
        {annual ? (
          <p className="mt-6 max-w-2xl text-sm text-muted-foreground">
            Annual billing is not a separate offer. The figure is twelve times the proposed monthly price, with no discount invented.
          </p>
        ) : null}
        <div className="mt-12 grid gap-px border border-border bg-border lg:grid-cols-3">
          {plans.map((plan) => {
            const amount = annual ? plan.price * 12 : plan.price;
            return (
              <article key={plan.id} className="flex flex-col bg-background p-6 sm:p-8">
                <p className="eyebrow">{plan.audience}</p>
                <h3 className="mt-4 text-2xl font-medium tracking-[-0.03em]">{plan.name}</h3>
                <p className="mt-6 text-4xl font-medium tracking-[-0.04em] tabular-nums">{formatMoney(amount)}</p>
                <p className="mt-1 text-sm text-muted-foreground">{annual ? "for 12 months" : "per month"}</p>
                <ul className="mt-8 flex-1 space-y-3">
                  {plan.features.map((feature) => (
                    <li key={feature.name} className="flex items-start justify-between gap-3 text-sm">
                      <span>{feature.name}</span>
                      {feature.live ? (
                        <Badge tone="outline">In demo</Badge>
                      ) : (
                        <Badge tone="caution">Proposed</Badge>
                      )}
                    </li>
                  ))}
                </ul>
                <Button href={`/signup?plan=${plan.id}`} variant={plan.id === "business" ? "primary" : "secondary"} className="mt-8 w-full">
                  Continue with {plan.name}
                </Button>
              </article>
            );
          })}
        </div>
        {detailed ? (
          <div className="mt-10 overflow-x-auto">
            <table className="w-full min-w-[640px] border-collapse text-left text-sm">
              <caption className="sr-only">Proposed plan comparison</caption>
              <thead>
                <tr className="border-b border-border">
                  <th scope="col" className="py-3 pr-4 font-medium">Feature</th>
                  {plans.map((plan) => (
                    <th key={plan.id} scope="col" className="py-3 pr-4 font-medium">
                      {plan.name}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {comparisonRows().map((row) => (
                  <tr key={row.name} className="border-b border-border">
                    <th scope="row" className="py-3 pr-4 font-normal">
                      {row.name}
                    </th>
                    {row.values.map((value, index) => (
                      <td key={`${row.name}-${index}`} className="py-3 pr-4 text-muted-foreground">
                        {value}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <p className="mt-8 text-sm">
            <a href="/pricing" className="link-underline">
              Compare the proposed plans
            </a>
          </p>
        )}
      </Container>
    </section>
  );
}

function comparisonRows() {
  const names = Array.from(new Set(plans.flatMap((plan) => plan.features.map((feature) => feature.name))));
  return names.map((name) => ({
    name,
    values: plans.map((plan) => {
      const feature = plan.features.find((item) => item.name === name);
      if (!feature) return "—";
      return feature.live ? "Included in the demo" : "Proposed, not active";
    }),
  }));
}
