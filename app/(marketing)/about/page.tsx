import type { Metadata } from "next";
import Link from "next/link";
import { siteConfig } from "@/lib/config/site";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";

export const metadata: Metadata = {
  title: "About",
  description: "An AI financial analyst for business owners who already have the records.",
};

export default function AboutPage() {
  return (
    <article className="border-b border-border py-20 sm:py-28">
      <Container width="narrow" className="grid gap-8">
        <p className="eyebrow">Company</p>
        <h1 className="text-[clamp(2.4rem,5vw,4rem)] font-medium leading-[0.98] tracking-[-0.04em]">
          Know your numbers. Grow your business.
        </h1>
        <p className="text-[17px] leading-relaxed text-muted-foreground">{siteConfig.brand.description}</p>
        <div className="grid gap-6 text-[15px] leading-relaxed text-foreground/85">
          <p>
            FinClarity is a virtual financial analyst for owners of retail, food, service, e-commerce and beauty businesses, and for growing companies that do not yet have a full-time analyst. You upload the statements, receipts, invoices and spreadsheets the business already produces. The product is Nigeria-first. The sample currency is the naira.
          </p>
          <p>
            The briefing answers where money is going, which costs look heavy, what could hurt cash, and how profit could improve. A bank balance is kept apart from profit. Loans, transfers, owner drawings and personal spending stay out of the operating result, and anything uncertain waits until you confirm it.
          </p>
          <p>
            Totals are produced in software, then explained in plain language with the lines underneath. The explanation is not an audit, and incomplete figures stay labelled as estimates.
          </p>
          <p>
            FinClarity does not move, hold, lend or invest money. It does not connect to a bank in this version. Prices on the site are a hypothesis, and this demo does not take payment.
          </p>
        </div>
        <div className="flex flex-wrap gap-3">
          <Button href="/signup" arrow>
            Start free analysis
          </Button>
          <Link href="/faq" className="link-underline self-center text-sm">
            Read the FAQ
          </Link>
        </div>
      </Container>
    </article>
  );
}
