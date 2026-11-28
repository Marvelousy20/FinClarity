"use client";

import { useState } from "react";
import { classificationExamples } from "@/lib/data/marketing";
import { formatSigned } from "@/lib/finance/money";
import { Container } from "@/components/ui/Container";
import { SectionIntro } from "@/components/ui/SectionIntro";
import { ScaleIn } from "@/components/effects/Reveal";

export function ProductShowcase() {
  const [activeId, setActiveId] = useState(classificationExamples[1].id);
  const active = classificationExamples.find((item) => item.id === activeId) ?? classificationExamples[0];

  return (
    <section id="product" className="border-b border-border bg-muted/40 py-20 sm:py-28 lg:py-36">
      <Container>
        <SectionIntro
          index="05"
          label="Product"
          title="Deposits are not always sales. Withdrawals are not always costs."
          description="Pick a line from the Bloom Fashion sample. The treatment is explicit, and nothing uncertain is filed in silence."
        />
        <ScaleIn className="mt-14 grid border border-border bg-surface lg:grid-cols-12">
          <div className="border-b border-border lg:col-span-5 lg:border-b-0 lg:border-r">
            <p className="eyebrow border-b border-border px-5 py-3">Sample lines · Bloom Fashion</p>
            <ul>
              {classificationExamples.map((item) => {
                const selected = item.id === active.id;
                return (
                  <li key={item.id}>
                    <button
                      type="button"
                      onClick={() => setActiveId(item.id)}
                      aria-pressed={selected}
                      className={`flex w-full items-baseline justify-between gap-4 border-b border-border px-5 py-4 text-left transition-colors last:border-b-0 ${
                        selected ? "bg-foreground text-background" : "hover:bg-surface-hover"
                      }`}
                    >
                      <span>
                        <span className="block text-[15px] font-medium">{item.description}</span>
                        <span className={`mt-1 block text-sm ${selected ? "text-background/70" : "text-muted-foreground"}`}>
                          {item.category}
                        </span>
                      </span>
                      <span className="shrink-0 tabular-nums">{formatSigned(item.amount)}</span>
                    </button>
                  </li>
                );
              })}
            </ul>
          </div>
          <div className="flex flex-col justify-between gap-8 p-6 sm:p-10 lg:col-span-7">
            <div>
              <p className="eyebrow">Treatment</p>
              <h3 className="mt-4 text-3xl font-medium tracking-[-0.03em] sm:text-4xl">{active.result}</h3>
              <p className="mt-4 max-w-lg text-[17px] leading-relaxed text-muted-foreground">{active.why}</p>
            </div>
            <p className="text-sm text-muted-foreground">
              Illustrative sample. Confirming a category in the product changes the review state. It does not rewrite the published November totals on its own.
            </p>
          </div>
        </ScaleIn>
      </Container>
    </section>
  );
}
