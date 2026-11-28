export function Testimonials({
  items,
}: {
  items: { quote: string; name: string; role: string }[];
}) {
  if (items.length === 0) return null;
  return (
    <section className="border-b border-border py-20" aria-label="Testimonials">
      <div className="mx-auto max-w-[1240px] px-5 sm:px-8 lg:px-16">
        <ul className="grid gap-10">
          {items.map((item) => (
            <li key={item.name}>
              <blockquote>
                <p className="text-3xl font-medium tracking-[-0.03em]">“{item.quote}”</p>
                <footer className="mt-4 text-sm text-muted-foreground">
                  {item.name}
                  <span className="mx-2">·</span>
                  {item.role}
                </footer>
              </blockquote>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
