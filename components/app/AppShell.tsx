"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { Menu, X } from "lucide-react";
import { appNavigation } from "@/lib/config/site";
import { insights, monthlySeries } from "@/lib/data/demo-finance";
import { useDemo } from "@/lib/demo/store";
import { Logo } from "@/components/brand/Logo";
import { cn } from "@/lib/utils";

export function AppShell({ children }: { children: React.ReactNode }) {
  const demo = useDemo();
  const pathname = usePathname();
  const router = useRouter();
  const [navOpen, setNavOpen] = useState(false);
  const [accountOpen, setAccountOpen] = useState(false);
  const [noticeOpen, setNoticeOpen] = useState(false);

  useEffect(() => {
    if (!demo.ready) return;
    if (!demo.signedIn) router.replace(`/login?next=${encodeURIComponent(pathname)}`);
    else if (!demo.account?.onboarded) router.replace("/onboarding");
  }, [demo.ready, demo.signedIn, demo.account, pathname, router]);

  const links = (
    <ul className="grid gap-1">
      {appNavigation.map((item) => {
        const active = item.href === "/dashboard" ? pathname === item.href : pathname.startsWith(item.href);
        return (
          <li key={item.href}>
            <Link
              href={item.href}
              aria-current={active ? "page" : undefined}
              onClick={() => setNavOpen(false)}
              className={cn(
                "block px-3 py-2 text-sm transition-colors",
                active ? "bg-foreground text-background" : "text-foreground/80 hover:bg-surface-hover hover:text-foreground",
              )}
            >
              {item.label}
            </Link>
          </li>
        );
      })}
    </ul>
  );

  return (
    <div className="min-h-screen bg-muted">
      <aside data-app-chrome className="fixed inset-y-0 left-0 z-30 hidden w-60 flex-col border-r border-border bg-background lg:flex">
        <div className="flex h-16 items-center px-5">
          <Logo href="/dashboard" />
        </div>
        <nav className="px-3" aria-label="Application">
          {links}
        </nav>
        <p className="mt-auto px-5 py-5 text-xs leading-relaxed text-muted-foreground">Read only. This demo does not move money.</p>
      </aside>

      {navOpen ? (
        <div className="fixed inset-0 z-40 lg:hidden" role="dialog" aria-modal="true" aria-label="Application navigation">
          <button type="button" className="absolute inset-0 bg-foreground/30" aria-label="Close navigation" onClick={() => setNavOpen(false)} />
          <div className="relative flex h-full w-72 flex-col bg-background">
            <div className="flex h-16 items-center justify-between px-5">
              <Logo href="/dashboard" />
              <button type="button" className="inline-flex size-10 items-center justify-center border border-border" onClick={() => setNavOpen(false)} aria-label="Close navigation">
                <X className="size-4" />
              </button>
            </div>
            <nav className="px-3">{links}</nav>
          </div>
        </div>
      ) : null}

      <div className="lg:pl-60">
        <header data-app-chrome className="sticky top-0 z-20 flex h-16 items-center gap-3 border-b border-border bg-background/90 px-4 backdrop-blur-[var(--blur)] lg:px-8">
          <button type="button" className="inline-flex size-10 items-center justify-center border border-border lg:hidden" aria-label="Open navigation" onClick={() => setNavOpen(true)}>
            <Menu className="size-4" />
          </button>
          <div className="min-w-0">
            <p className="truncate text-sm font-medium">{demo.ready ? demo.profile.name || "Business" : "Loading session"}</p>
            <p className="truncate text-xs text-muted-foreground">Illustrative records</p>
          </div>
          <label className="ml-auto hidden items-center gap-2 text-sm sm:flex">
            <span className="text-muted-foreground">Period</span>
            <select
              value={demo.periodId}
              onChange={(event) => demo.setPeriod(event.target.value)}
              className="h-9 border border-border bg-surface px-2 text-sm"
              aria-label="Reporting period"
            >
              {monthlySeries.map((month) => (
                <option key={month.id} value={month.id}>
                  {month.label}
                </option>
              ))}
            </select>
          </label>
          <div className="relative">
            <button
              type="button"
              className="h-9 border border-border px-3 text-sm"
              aria-expanded={noticeOpen}
              onClick={() => {
                setNoticeOpen((value) => !value);
                setAccountOpen(false);
              }}
            >
              Sample notices
            </button>
            {noticeOpen ? (
              <div className="absolute right-0 z-30 mt-2 w-80 border border-border bg-surface p-3 shadow-[var(--shadow)]">
                <p className="eyebrow">Not live alerts</p>
                <ul className="mt-3 grid gap-3">
                  {insights.map((insight) => (
                    <li key={insight.id}>
                      <Link href={insight.href} className="block text-sm font-medium hover:underline" onClick={() => setNoticeOpen(false)}>
                        {insight.title}
                      </Link>
                      <p className="mt-1 text-xs text-muted-foreground">{insight.source}</p>
                    </li>
                  ))}
                </ul>
              </div>
            ) : null}
          </div>
          <div className="relative">
            <button
              type="button"
              className="h-9 max-w-36 truncate border border-border px-3 text-sm"
              aria-expanded={accountOpen}
              aria-haspopup="menu"
              onClick={() => {
                setAccountOpen((value) => !value);
                setNoticeOpen(false);
              }}
            >
              {demo.account?.name ?? "Account"}
            </button>
            {accountOpen ? (
              <div role="menu" className="absolute right-0 z-30 mt-2 w-48 border border-border bg-surface p-1 shadow-[var(--shadow)]">
                <Link href="/dashboard/settings" role="menuitem" className="block px-3 py-2 text-sm hover:bg-surface-hover" onClick={() => setAccountOpen(false)}>
                  Settings
                </Link>
                <button
                  type="button"
                  role="menuitem"
                  className="block w-full px-3 py-2 text-left text-sm hover:bg-surface-hover"
                  onClick={() => {
                    demo.signOut();
                    router.push("/");
                  }}
                >
                  Sign out
                </button>
              </div>
            ) : null}
          </div>
        </header>
        <div className="border-b border-border bg-background px-4 py-3 sm:hidden">
          <label className="grid gap-1 text-sm">
            <span className="text-muted-foreground">Period</span>
            <select
              value={demo.periodId}
              onChange={(event) => demo.setPeriod(event.target.value)}
              className="h-10 border border-border bg-surface px-2"
              aria-label="Reporting period"
            >
              {monthlySeries.map((month) => (
                <option key={month.id} value={month.id}>
                  {month.label}
                </option>
              ))}
            </select>
          </label>
        </div>
        <main id="content" className="px-4 py-6 sm:px-6 lg:px-10 lg:py-10">
          {children}
        </main>
      </div>
    </div>
  );
}
