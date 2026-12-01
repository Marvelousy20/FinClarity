import Link from "next/link";
import { siteConfig } from "@/lib/config/site";
import { Logo } from "@/components/brand/Logo";
import { Container } from "@/components/ui/Container";

export function Footer() {
  return (
    <footer data-site-chrome className="border-t border-border bg-background">
      <Container className="grid gap-12 py-16 md:grid-cols-12">
        <div className="md:col-span-5">
          <Logo />
          <p className="mt-5 max-w-sm text-sm leading-relaxed text-muted-foreground">{siteConfig.brand.statement}</p>
          <a href={siteConfig.contact.href} className="link-underline mt-6 inline-block text-sm text-foreground">
            {siteConfig.contact.email}
          </a>
          <p className="mt-6 text-sm text-muted-foreground">© 2026 {siteConfig.brand.name}</p>
        </div>
        <div className="grid gap-8 sm:grid-cols-3 md:col-span-7">
          {siteConfig.footer.columns.map((column) => (
            <div key={column.title}>
              <p className="eyebrow">{column.title}</p>
              <ul className="mt-4 grid gap-2">
                {column.links.map((link) => (
                  <li key={link.href}>
                    <Link href={link.href} className="link-underline text-sm text-foreground/80 hover:text-foreground">
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </Container>
    </footer>
  );
}
