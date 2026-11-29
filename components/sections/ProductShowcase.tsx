"use client";

import { useState } from "react";
import { analystBriefs } from "@/lib/data/marketing";
import { Container } from "@/components/ui/Container";
import { SectionIntro } from "@/components/ui/SectionIntro";
import { ScaleIn } from "@/components/effects/Reveal";

export function ProductShowcase() {
  const [activeId, setActiveId] = useState(analystBriefs[0].id);
  const active = analystBriefs.find((item) => item.id === activeId) ?? analystBriefs[0];

  return (
    <section id="product" className="border-b border-border bg-muted/40 py-20 sm:py-28 lg:py-36">
      <Container>
        <SectionIntro
          index="05"
          label="The analyst"
          title="Ask the question. Get the finding."
          description="The product leads with an answer a business owner can use. The Bloom Fashion sample stays underneath, so every finding has a figure you can check."
        />
        <ScaleIn className="mt-14 grid border border-border bg-surface lg:grid-cols-12">
          <div className="border-b border-border lg:col-span-5 lg:border-b-0 lg:border-r">
            <p className="eyebrow border-b border-border px-5 py-3">Questions · Bloom Fashion</p>
            <ul>
              {analystBriefs.map((item) => {
                const selected = item.id === active.id;
                return (
                  <li key={item.id}>
                    <button
                      type="button"
                      onClick={() => setActiveId(item.id)}
                      aria-pressed={selected}
                      className={`w-full border-b border-border px-5 py-4 text-left text-[15px] font-medium transition-colors last:border-b-0 ${
                        selected ? "bg-foreground text-background" : "hover:bg-surface-hover"
                      }`}
                    >
                      {item.question}
                    </button>
                  </li>
                );
              })}
            </ul>
          </div>
          <div className="flex flex-col justify-between gap-8 p-6 sm:p-10 lg:col-span-7">
            <div>
              <p className="eyebrow">Analyst · sample</p>
              <h3 className="mt-4 text-3xl font-medium tracking-[-0.03em] sm:text-4xl">{active.question}</h3>
              <p className="mt-4 max-w-lg text-[17px] leading-relaxed text-muted-foreground">{active.answer}</p>
            </div>
            <p className="text-sm text-muted-foreground">
              {active.evidence}. Illustrative sample. A live model is not connected, and a loan, a transfer, or an owner drawing stays out of estimated profit.
            </p>
          </div>
        </ScaleIn>
      </Container>
    </section>
  );
}
