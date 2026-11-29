import { siteConfig } from "@/lib/config/site";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { Reveal, Stagger } from "@/components/effects/Reveal";
import { GradientBackground } from "@/components/effects/GradientBackground";
import { GridBackground } from "@/components/effects/GridBackground";
import { NoiseOverlay } from "@/components/effects/NoiseOverlay";
import { SampleDashboard } from "@/components/sections/SampleDashboard";

const records = ["Bank statements", "Receipts", "Invoices", "Spreadsheets"];

export function Hero() {
  const { hero } = siteConfig;
  return (
    <section className="relative overflow-hidden border-b border-border">
      {siteConfig.effects.glow ? <GradientBackground intensity="subtle" position="top" accent="primary" /> : null}
      {siteConfig.effects.grid ? <GridBackground /> : null}
      {siteConfig.effects.noise ? <NoiseOverlay className="opacity-30" /> : null}
      <Container className="relative grid items-center gap-14 py-16 sm:py-20 lg:grid-cols-12 lg:gap-10 lg:py-28">
        <Stagger immediate className="lg:col-span-6">
          <p className="eyebrow text-foreground/70">{hero.eyebrow}</p>
          <h1 className="mt-5 max-w-[19ch] text-[clamp(2.6rem,6.2vw,5.4rem)] font-medium leading-[0.94] tracking-[-0.045em] text-balance">
            {hero.title}
          </h1>
          <p className="mt-6 max-w-md text-[17px] leading-relaxed text-muted-foreground">{hero.description}</p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Button href={siteConfig.primaryCta.href} size="lg" arrow>
              {siteConfig.primaryCta.label}
            </Button>
            <Button href={siteConfig.secondaryCta.href} variant="secondary" size="lg">
              {siteConfig.secondaryCta.label}
            </Button>
          </div>
        </Stagger>
        <Reveal immediate delay={0.28} className="lg:col-span-6">
          <SampleDashboard />
        </Reveal>
      </Container>
      <Container className="relative border-t border-border">
        <ul className="flex flex-wrap gap-x-8 gap-y-3 py-4">
          {records.map((record) => (
            <li key={record} className="eyebrow">
              {record}
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
