import type { Metadata } from "next";
import { termsSections } from "@/lib/data/legal";
import { Container } from "@/components/ui/Container";

export const metadata: Metadata = {
  title: "Terms",
  description: "The terms for using monivvia.",
};

export default function TermsPage() {
  return (
    <article className="border-b border-border py-20 sm:py-28">
      <Container width="narrow">
        <p className="eyebrow">Terms</p>
        <h1 className="mt-4 text-4xl font-medium tracking-[-0.03em]">Terms of use</h1>
        <p className="mt-4 text-[15px] leading-relaxed text-muted-foreground">
          The agreement for your account, your records, and the briefings monivvia prepares. Questions go to hello@monivvia.com.
        </p>
        <div className="mt-10 grid gap-8">
          {termsSections.map((section) => (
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
