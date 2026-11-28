import type { Metadata } from "next";
import Link from "next/link";
import { siteConfig } from "@/lib/config/site";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";

export const metadata: Metadata = {
  title: "About",
  description: "What FinClarity is, who it is for, and what it does not do.",
};

export default function AboutPage() {
  return (
    <article className="border-b border-border py-20 sm:py-28">
      <Container width="narrow" className="grid gap-8">
        <p className="eyebrow">Company</p>
        <h1 className="text-[clamp(2.4rem,5vw,4rem)] font-medium leading-[0.98] tracking-[-0.04em]">
          Know the numbers before you make the next decision.
        </h1>
        <p className="text-[17px] leading-relaxed text-muted-foreground">{siteConfig.brand.description}</p>
        <div className="grid gap-6 text-[15px] leading-relaxed text-foreground/85">
          <p>
            FinClarity is for owners of retail, food, service, e-commerce and beauty businesses, and for growing companies that do not yet have a full-time financial analyst. The product is Nigeria-first. The sample currency is the naira.
          </p>
          <p>
            A bank balance is not profit. Deposits are not always sales. Withdrawals are not always expenses. Loans, owner contributions, transfers and drawings need their own treatment, and anything uncertain waits for a person to confirm it.
          </p>
          <p>
            The calculation engine produces the totals. An advisor can explain them and point at the lines underneath. It is not the source of the arithmetic, and it must not be treated as an audit.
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
