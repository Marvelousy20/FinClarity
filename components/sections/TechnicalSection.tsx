import { pipeline } from "@/lib/data/marketing";
import { Container } from "@/components/ui/Container";
import { SectionIntro } from "@/components/ui/SectionIntro";

export function TechnicalSection() {
  return (
    <section id="method" className="border-b border-border py-20 sm:py-28 lg:py-36">
      <Container className="grid gap-12 lg:grid-cols-12 lg:gap-10">
        <div className="lg:col-span-5">
          <SectionIntro
            index="06"
            label="Why a finding can be trusted"
            title="Every answer stays tied to the records."
            description="The analyst names a figure and where it came from. Totals are added in software. A language model does not invent the arithmetic, and incomplete records stay labelled as estimates."
          />
        </div>
        <div className="lg:col-span-7">
          <div className="border border-foreground/15 bg-secondary text-secondary-foreground">
            <div className="flex items-center justify-between border-b border-white/10 px-4 py-3">
              <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-white/60">profit.ts</p>
              <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-white/40">Deterministic</p>
            </div>
            <pre className="overflow-x-auto px-4 py-6 font-mono text-[13px] leading-7 sm:px-6 sm:text-sm">
              <code>
                <span className="text-white/45">{"// drawings, transfers, loans and personal spending stay out"}</span>
                {"\n"}
                <span className="text-emerald-200">estimatedNetProfit</span>
                {" = revenue - operatingExpenses"}
                {"\n\n"}
                <span className="text-white/45">{"// November sample"}</span>
                {"\n"}
                <span className="text-emerald-200">estimatedNetProfit</span>
                {" = 2_450_000 - 1_680_000"}
                {"\n"}
                <span className="text-white/45">{"// 770_000"}</span>
              </code>
            </pre>
          </div>
          <ol className="mt-6 grid gap-3 sm:grid-cols-2">
            {pipeline.map((step, index) => (
              <li key={step} className="flex items-baseline gap-3 border-t border-border pt-3">
                <span className="font-mono text-[11px] text-muted-foreground">0{index + 1}</span>
                <span className="text-sm">{step}</span>
              </li>
            ))}
          </ol>
        </div>
      </Container>
    </section>
  );
}
