import { trustPoints } from "@/lib/data/marketing";
import { Container } from "@/components/ui/Container";
import { SectionIntro } from "@/components/ui/SectionIntro";

export function Trust() {
  return (
    <section id="trust" className="border-b border-border py-20 sm:py-28 lg:py-36">
      <Container className="grid gap-12 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <SectionIntro
            index="09"
            label="Trust"
            title="Financial records are sensitive. The product is built to read them, not to hold the money."
            description="The notes below are design intentions and demo limits. They are not certifications, audits or regulatory approvals."
          />
        </div>
        <ul className="border-t border-border lg:col-span-7">
          {trustPoints.map((point, index) => (
            <li key={point.title} className="grid gap-2 border-b border-border py-6 sm:grid-cols-[4.5rem_1fr] sm:gap-4">
              <span className="font-mono text-xs text-muted-foreground">0{index + 1}</span>
              <div>
                <h3 className="text-lg font-medium tracking-[-0.02em]">{point.title}</h3>
                <p className="mt-2 text-[15px] leading-relaxed text-muted-foreground">{point.body}</p>
              </div>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
