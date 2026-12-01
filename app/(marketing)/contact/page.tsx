import type { Metadata } from "next";
import { siteConfig } from "@/lib/config/site";
import { ContactForm } from "@/components/contact/ContactForm";
import { Container } from "@/components/ui/Container";

export const metadata: Metadata = {
  title: "Contact",
  description: "Write to monivvia at hello@monivvia.com about the product, pricing, or your briefing.",
};

const reasons = [
  { title: "Product", body: "How a briefing works, which records to upload, and what the analyst can answer." },
  { title: "Pricing", body: "Free, Business, and Pro, and which plan fits the way you run the month." },
  { title: "Support", body: "Help with an account, a report, or a line the analyst is unsure about." },
];

export default function ContactPage() {
  return (
    <article className="border-b border-border py-20 sm:py-28">
      <Container className="grid gap-14 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-5">
          <p className="eyebrow">Contact</p>
          <h1 className="mt-4 text-[clamp(2.4rem,5vw,4rem)] font-medium leading-[0.98] tracking-[-0.04em]">
            Tell us what you need to know.
          </h1>
          <p className="mt-5 text-[17px] leading-relaxed text-muted-foreground">
            Write about your business, a plan, or a question the numbers are not answering. We read every message.
          </p>
          <a href={siteConfig.contact.href} className="mt-8 inline-block text-lg font-medium tracking-[-0.02em] link-underline">
            {siteConfig.contact.email}
          </a>
          <ul className="mt-10 divide-y divide-border border-y border-border">
            {reasons.map((reason) => (
              <li key={reason.title} className="py-4">
                <p className="text-sm font-medium">{reason.title}</p>
                <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{reason.body}</p>
              </li>
            ))}
          </ul>
        </div>
        <div className="lg:col-span-7">
          <ContactForm />
        </div>
      </Container>
    </article>
  );
}
