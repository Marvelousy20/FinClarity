import { industryCases } from "@/lib/data/marketing";
import { Container } from "@/components/ui/Container";
import { SectionIntro } from "@/components/ui/SectionIntro";
import { BentoCell, BentoGrid } from "@/components/sections/BentoGrid";

export function Industries() {
  return (
    <section id="industries" className="border-b border-border py-20 sm:py-28 lg:py-36">
      <Container>
        <SectionIntro
          index="07"
          label="Industries"
          title="The questions change with the business."
          description="A restaurant watches food cost. A clothing shop watches inventory. An agency watches which clients actually pay for the team. Bloom Fashion, a clothing business, is the worked example."
        />
        <BentoGrid className="mt-14">
          {industryCases.map((item) => (
            <BentoCell key={item.title} className={item.span}>
              <p className="eyebrow">{item.audience}</p>
              <h3 className="mt-4 text-2xl font-medium tracking-[-0.03em]">{item.title}</h3>
              <p className="mt-3 max-w-md text-[15px] leading-relaxed text-muted-foreground">{item.body}</p>
            </BentoCell>
          ))}
        </BentoGrid>
      </Container>
    </section>
  );
}
