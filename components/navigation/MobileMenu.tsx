"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { X } from "lucide-react";
import { siteConfig } from "@/lib/config/site";
import { Button } from "@/components/ui/Button";

export function MobileMenu({ open, onClose }: { open: boolean; onClose: () => void }) {
  const closeRef = useRef<HTMLButtonElement>(null);
  const pathname = usePathname();

  useEffect(() => {
    if (!open) return;
    const previous = document.activeElement as HTMLElement | null;
    closeRef.current?.focus();
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
      previous?.focus();
    };
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div className="fixed inset-x-0 bottom-0 top-16 z-40 border-t border-border bg-background lg:hidden" role="dialog" aria-modal="true" aria-label="Navigation">
      <div className="flex items-center justify-between px-5 py-3">
        <p className="eyebrow">Menu</p>
        <button ref={closeRef} type="button" onClick={onClose} className="inline-flex size-10 items-center justify-center border border-border" aria-label="Close menu">
          <X className="size-4" />
        </button>
      </div>
      <nav className="flex flex-col gap-6 overflow-y-auto px-5 pb-10">
        {siteConfig.navigation.map((item) => (
          <div key={item.label} className="border-t border-border pt-5">
            {item.children ? (
              <>
                <p className="text-sm text-muted-foreground">{item.label}</p>
                <ul className="mt-3 grid gap-2">
                  {item.children.map((child) => (
                    <li key={child.href}>
                      <Link href={child.href} onClick={onClose} className="block py-1 text-2xl font-medium tracking-[-0.03em]">
                        {child.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </>
            ) : (
              <Link href={item.href} onClick={onClose} className="block text-2xl font-medium tracking-[-0.03em]" aria-current={pathname === item.href ? "page" : undefined}>
                {item.label}
              </Link>
            )}
          </div>
        ))}
        <div className="grid gap-3 border-t border-border pt-5">
          <Button href={siteConfig.signIn.href} variant="secondary" onClick={onClose}>
            {siteConfig.signIn.label}
          </Button>
          <Button href={siteConfig.primaryCta.href} arrow>
            {siteConfig.primaryCta.label}
          </Button>
        </div>
      </nav>
    </div>
  );
}
