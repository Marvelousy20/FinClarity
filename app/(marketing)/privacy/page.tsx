import type { Metadata } from "next";
import { privacySections } from "@/lib/data/legal";
import { Container } from "@/components/ui/Container";

export const metadata: Metadata = {
  title: "Privacy",
  description: "How monivvia uses the records and account details you provide.",
};

export default function PrivacyPage() {
  return (
    <article className="border-b border-border py-20 sm:py-28">
      <Container width="narrow">
        <p className="eyebrow">Privacy</p>
        <h1 className="mt-4 text-4xl font-medium tracking-[-0.03em]">Privacy</h1>
        <p className="mt-4 text-[15px] leading-relaxed text-muted-foreground">
          How monivvia uses your account and the records you upload. Write to hello@monivvia.com with any question.
        </p>
        <div className="mt-10 grid gap-8">
          {privacySections.map((section) => (
            <section key={section.heading}>
              <h2 className="text-xl font-medium tracking-[-0.02em]">{section.heading}</h2>
              {section.paragraphs.map((paragraph) => (
                <p key={paragraph} className="mt-3 text-[15px] leading-relaxed text-muted-foreground">
                  {paragraph}
                </p>
              ))}
            </section>
          ))}
        </div>
      </Container>
    </article>
  );
}
