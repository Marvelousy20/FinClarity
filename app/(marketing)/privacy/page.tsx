import type { Metadata } from "next";
import { privacySections } from "@/lib/data/legal";
import { Container } from "@/components/ui/Container";

export const metadata: Metadata = {
  title: "Privacy",
  description: "Draft privacy notes for FinClarity. Not a reviewed legal policy.",
};

export default function PrivacyPage() {
  return (
    <article className="border-b border-border py-20 sm:py-28">
      <Container width="narrow">
        <p className="eyebrow">Privacy</p>
        <h1 className="mt-4 text-4xl font-medium tracking-[-0.03em]">Privacy notes</h1>
        <p className="mt-4 border border-border bg-surface px-4 py-3 text-sm leading-relaxed text-muted-foreground">
          Draft for the product prototype. Not legal advice. Not reviewed by counsel. Not a claim of compliance.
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
