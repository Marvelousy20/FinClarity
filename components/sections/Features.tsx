import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { features } from "@/lib/data/marketing";
import { Container } from "@/components/ui/Container";
import { SectionIntro } from "@/components/ui/SectionIntro";

export function Features() {
  const [lead, ...rest] = features;
  return (
    <section id="features" className="border-b border-border py-20 sm:py-28 lg:py-36">
      <Container>
        <SectionIntro
          index="04"
          label="Platform"
          title="Answers for the decisions that move the business."
          description="Where the money goes. Which costs look heavy. What the risks are. What a hire or a spend would do to profit."
        />
        <Link
          href={lead.href}
          className="group mt-14 grid border border-border bg-surface transition-colors hover:bg-surface-hover lg:grid-cols-12"
        >
          <div className="border-b border-border p-7 sm:p-10 lg:col-span-6 lg:border-b-0 lg:border-r">
            <p className="eyebrow">{lead.label}</p>
            <h3 className="mt-4 text-3xl font-medium tracking-[-0.03em] sm:text-4xl">{lead.title}</h3>
            <p className="mt-4 max-w-md text-[16px] leading-relaxed text-muted-foreground">{lead.body}</p>
            <span className="mt-8 inline-flex items-center gap-2 text-sm font-medium">
              {lead.action}
              <ArrowUpRight className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </span>
          </div>
          <div className="grid content-between gap-8 p-7 sm:p-10 lg:col-span-6">
            <div>
              <p className="eyebrow">November sample · Bloom Fashion</p>
              <p className="mt-3 max-w-sm text-lg leading-snug tracking-[-0.02em]">
                Marketing is 15% of costs. Cash covers under a month of expenses. Estimated profit is ₦770k, and it is still an estimate.
              </p>
            </div>
            <dl className="grid grid-cols-2 gap-px border border-border bg-border">
              {[
                ["Revenue", "₦2.45m"],
                ["Expenses", "₦1.68m"],
                ["Est. profit", "₦770k"],
                ["Cash", "₦1.12m"],
              ].map(([label, value]) => (
                <div key={label} className="bg-surface px-4 py-3">
                  <dt className="eyebrow">{label}</dt>
                  <dd className="mt-2 text-xl font-medium tabular-nums">{value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </Link>
        <ul className="mt-px grid border border-t-0 border-border sm:grid-cols-2 lg:grid-cols-3">
          {rest.map((feature) => (
            <li key={feature.title} className="border-b border-border last:border-b-0 sm:[&:nth-child(odd)]:border-r lg:[&:nth-child(3n)]:border-r-0 lg:[&:nth-child(odd)]:border-r">
              <Link href={feature.href} className="group flex h-full flex-col p-6 transition-colors hover:bg-surface sm:p-7">
                <p className="eyebrow">{feature.label}</p>
                <h3 className="mt-4 text-xl font-medium tracking-[-0.02em]">{feature.title}</h3>
                <p className="mt-2 flex-1 text-[15px] leading-relaxed text-muted-foreground">{feature.body}</p>
                <ArrowUpRight className="mt-6 size-4 text-muted-foreground transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-foreground" />
              </Link>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
