"use client";

import { useState } from "react";
import { faq } from "@/lib/data/marketing";
import { Container } from "@/components/ui/Container";
import { SectionIntro } from "@/components/ui/SectionIntro";

export function FAQ({ showIntro = true }: { showIntro?: boolean }) {
  const [open, setOpen] = useState<string | null>(faq[0]?.question ?? null);

  return (
    <section id="faq" className="border-b border-border py-20 sm:py-28 lg:py-36">
      <Container className="grid gap-12 lg:grid-cols-12">
        {showIntro ? (
          <div className="lg:col-span-4">
            <SectionIntro index="10" label="FAQ" title="The questions owners ask before they upload a file." />
          </div>
        ) : null}
        <div className={showIntro ? "lg:col-span-8" : "lg:col-span-12"}>
          <ul className="border-t border-border">
            {faq.map((item) => {
              const expanded = open === item.question;
              return (
                <li key={item.question} className="border-b border-border">
                  <h3>
                    <button
                      type="button"
                      className="flex w-full items-center justify-between gap-6 py-5 text-left text-lg font-medium tracking-[-0.02em]"
                      aria-expanded={expanded}
                      onClick={() => setOpen(expanded ? null : item.question)}
                    >
                      {item.question}
                      <span aria-hidden className="font-mono text-sm text-muted-foreground">
                        {expanded ? "–" : "+"}
                      </span>
                    </button>
                  </h3>
                  {expanded ? <p className="max-w-2xl pb-5 text-[15px] leading-relaxed text-muted-foreground">{item.answer}</p> : null}
                </li>
              );
            })}
          </ul>
        </div>
      </Container>
    </section>
  );
}
