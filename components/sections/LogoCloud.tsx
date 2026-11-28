import { Container } from "@/components/ui/Container";

export function LogoCloud({ items }: { items: { name: string }[] }) {
  if (items.length === 0) return null;
  return (
    <section className="border-b border-border py-10" aria-label="Customers">
      <Container className="flex flex-wrap items-center gap-x-10 gap-y-4">
        <p className="eyebrow">Trusted by teams at</p>
        <ul className="flex flex-wrap gap-x-8 gap-y-3">
          {items.map((item) => (
            <li key={item.name} className="font-medium tracking-[0.14em]">
              {item.name}
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
