import { howItWorks } from "@/lib/data/marketing";
import { Container } from "@/components/ui/Container";
import { SectionIntro } from "@/components/ui/SectionIntro";

export function HowItWorks() {
  return (
    <section id="how-it-works" className="border-b border-border py-20 sm:py-28 lg:py-36">
      <Container>
        <SectionIntro
          index="03"
          label="How it works"
          title="Four steps. No accounting degree."
          description="Upload what you already have. Confirm what the suggestion is unsure about. Read profit, costs and cash as separate facts."
        />
        <ol className="mt-14 grid gap-px border border-border bg-border sm:grid-cols-2 lg:grid-cols-4">
          {howItWorks.map((step) => (
            <li key={step.index} className="bg-background p-6 sm:p-7">
              <p className="font-mono text-sm text-primary">{step.index}</p>
              <h3 className="mt-6 text-xl font-medium tracking-[-0.02em]">{step.title}</h3>
              <p className="mt-3 text-[15px] leading-relaxed text-muted-foreground">{step.body}</p>
            </li>
          ))}
        </ol>
      </Container>
    </section>
  );
}
