"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronDown, Menu } from "lucide-react";
import { siteConfig } from "@/lib/config/site";
import { Logo } from "@/components/brand/Logo";
import { Button } from "@/components/ui/Button";
import { MobileMenu } from "@/components/navigation/MobileMenu";
import { cn } from "@/lib/utils";

export function Navbar() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [openMenu, setOpenMenu] = useState<string | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const { transparent, sticky, blurOnScroll } = siteConfig.navbar;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const solid = !transparent || scrolled;

  return (
    <header
      data-site-chrome
      className={cn(
        "inset-x-0 top-0 z-50 h-16",
        sticky ? "fixed" : "absolute",
        solid ? "border-b border-border bg-background/85" : "border-b border-transparent bg-transparent",
        solid && blurOnScroll && "backdrop-blur-[var(--blur)]",
      )}
    >
      <div className="mx-auto flex h-full max-w-[1440px] items-center justify-between gap-6 px-5 sm:px-8 lg:px-16 xl:px-20">
        <Logo />
        <nav className="hidden items-center gap-1 lg:flex" aria-label="Primary">
          {siteConfig.navigation.map((item) =>
            item.children ? (
              <div
                key={item.label}
                className="relative"
                onMouseEnter={() => setOpenMenu(item.label)}
                onMouseLeave={() => setOpenMenu(null)}
              >
                <button
                  type="button"
                  className="inline-flex items-center gap-1 px-3 py-2 text-sm text-foreground/80 transition-colors hover:text-foreground"
                  aria-expanded={openMenu === item.label}
                  aria-haspopup="true"
                  onClick={() => setOpenMenu((current) => (current === item.label ? null : item.label))}
                >
                  {item.label}
                  <ChevronDown className={cn("size-3.5 transition-transform", openMenu === item.label && "rotate-180")} />
                </button>
                <div className={cn("absolute left-0 top-full z-20 w-72 pt-2", openMenu === item.label ? "block" : "hidden")}>
                  <div className="border border-border bg-surface p-2 shadow-[var(--shadow)]">
                    {item.children.map((child) => (
                      <Link
                        key={child.href}
                        href={child.href}
                        className="block px-3 py-2.5 transition-colors hover:bg-surface-hover"
                        onClick={() => setOpenMenu(null)}
                      >
                        <span className="block text-sm font-medium">{child.label}</span>
                        <span className="mt-0.5 block text-sm text-muted-foreground">{child.description}</span>
                      </Link>
                    ))}
                  </div>
                </div>
              </div>
            ) : (
              <Link
                key={item.href}
                href={item.href}
                aria-current={pathname === item.href ? "page" : undefined}
                className={cn(
                  "px-3 py-2 text-sm transition-colors hover:text-foreground",
                  pathname === item.href ? "text-foreground" : "text-foreground/80",
                )}
              >
                {item.label}
              </Link>
            ),
          )}
        </nav>
        <div className="hidden items-center gap-2 lg:flex">
          <Button href={siteConfig.signIn.href} variant="ghost" size="sm">
            {siteConfig.signIn.label}
          </Button>
          <Button href={siteConfig.primaryCta.href} size="sm" arrow>
            {siteConfig.primaryCta.label}
          </Button>
        </div>
        <button
          type="button"
          className="inline-flex size-10 items-center justify-center border border-border lg:hidden"
          aria-expanded={mobileOpen}
          aria-controls="mobile-navigation"
          onClick={() => setMobileOpen((value) => !value)}
        >
          <Menu className="size-4" />
          <span className="sr-only">{mobileOpen ? "Close menu" : "Open menu"}</span>
        </button>
      </div>
      <div id="mobile-navigation">
        <MobileMenu open={mobileOpen} onClose={() => setMobileOpen(false)} />
      </div>
    </header>
  );
}
