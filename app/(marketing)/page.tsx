import type { Metadata } from "next";
import { siteConfig } from "@/lib/config/site";
import { CTA } from "@/components/sections/CTA";
import { FAQ } from "@/components/sections/FAQ";
import { Features } from "@/components/sections/Features";
import { Hero } from "@/components/sections/Hero";
import { HowItWorks } from "@/components/sections/HowItWorks";
import { Industries } from "@/components/sections/Industries";
import { LogoCloud } from "@/components/sections/LogoCloud";
import { Pricing } from "@/components/sections/Pricing";
import { Problem } from "@/components/sections/Problem";
import { ProductShowcase } from "@/components/sections/ProductShowcase";
import { TechnicalSection } from "@/components/sections/TechnicalSection";
import { Testimonials } from "@/components/sections/Testimonials";
import { Trust } from "@/components/sections/Trust";

export const metadata: Metadata = {
  title: siteConfig.brand.tagline,
  description: siteConfig.brand.description,
};

export default function HomePage() {
  const sections = siteConfig.sections;
  return (
    <>
      {sections.hero ? <Hero /> : null}
      <LogoCloud items={siteConfig.logoCloud} />
      {sections.problem ? <Problem /> : null}
      {sections.howItWorks ? <HowItWorks /> : null}
      {sections.features ? <Features /> : null}
      {sections.showcase ? <ProductShowcase /> : null}
      {sections.technical ? <TechnicalSection /> : null}
      {sections.industries ? <Industries /> : null}
      <Testimonials items={siteConfig.testimonials} />
      {sections.pricing ? <Pricing /> : null}
      {sections.trust ? <Trust /> : null}
      {sections.faq ? <FAQ /> : null}
      {sections.cta ? <CTA /> : null}
    </>
  );
}
