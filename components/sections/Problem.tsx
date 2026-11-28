import { problems } from "@/lib/data/marketing";
import { Container } from "@/components/ui/Container";
import { SectionIntro } from "@/components/ui/SectionIntro";
import { Reveal } from "@/components/effects/Reveal";

export function Problem() {
  return (
    <section id="problem" className="border-b border-border py-20 sm:py-28 lg:py-36">
      <Container className="grid gap-14 lg:grid-cols-12 lg:gap-10">
        <Reveal className="lg:col-span-5">
          <SectionIntro
            index="02"
            label="The problem"
            title="A bank balance does not tell you if the business made money."
            description="Money comes in and goes out. That movement does not say whether you can hire, which costs are climbing, or whether a quiet month would hurt."
          />
        </Reveal>
        <div className="lg:col-span-7">
          <ol className="border-t border-border">
            {problems.map((item, index) => (
              <li key={item.question} className="grid gap-2 border-b border-border py-5 sm:grid-cols-[4rem_1fr] sm:gap-6">
                <span className="font-mono text-xs tracking-[0.14em] text-muted-foreground">0{index + 1}</span>
                <div>
                  <p className="text-lg font-medium tracking-[-0.02em]">{item.question}</p>
                  <p className="mt-1.5 max-w-xl text-[15px] leading-relaxed text-muted-foreground">{item.detail}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </Container>
    </section>
  );
}
