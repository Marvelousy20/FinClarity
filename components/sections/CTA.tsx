import { siteConfig } from "@/lib/config/site";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { GridBackground } from "@/components/effects/GridBackground";

export function CTA() {
  return (
    <section className="relative overflow-hidden bg-secondary text-secondary-foreground">
      <GridBackground className="opacity-40" />
      <Container className="relative py-24 sm:py-32">
        <p className="eyebrow text-white/55">11 / Next</p>
        <h2 className="mt-4 max-w-[14ch] text-[clamp(2.6rem,6vw,5rem)] font-medium leading-[0.95] tracking-[-0.045em]">
          See what the numbers are actually saying.
        </h2>
        <p className="mt-6 max-w-md text-[17px] leading-relaxed text-white/70">
          Start with the Bloom Fashion sample, or set up your own business profile. Payment is not collected.
        </p>
        <div className="mt-8">
          <Button href={siteConfig.primaryCta.href} variant="inverse" size="lg" arrow>
            {siteConfig.primaryCta.label}
          </Button>
        </div>
      </Container>
    </section>
  );
}
