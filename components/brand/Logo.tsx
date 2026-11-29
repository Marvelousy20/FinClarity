import Link from "next/link";
import { siteConfig } from "@/lib/config/site";
import { cn } from "@/lib/utils";

export function Logo({ href = "/", className, tone = "default" }: { href?: string; className?: string; tone?: "default" | "inverse" }) {
  return (
    <Link href={href} className={cn("inline-flex items-center gap-2.5", className)} aria-label={siteConfig.brand.name}>
      <svg viewBox="0 0 16 16" className="size-4 shrink-0" aria-hidden>
        <rect
          x="0.5"
          y="0.5"
          width="15"
          height="15"
          fill="none"
          stroke="currentColor"
          strokeOpacity={tone === "inverse" ? 0.7 : 0.8}
        />
        <rect x="5" y="5" width="6" height="6" className="fill-primary" />
      </svg>
      <span className={cn("text-[15px] font-medium tracking-[-0.02em]", tone === "inverse" && "text-background")}>
        {siteConfig.brand.wordmark}
        {siteConfig.brand.mark ? (
          <span className={cn("ml-1.5 font-mono text-[11px] tracking-[0.16em]", tone === "inverse" ? "text-background/70" : "text-muted-foreground")}>
            {siteConfig.brand.mark}
          </span>
        ) : null}
      </span>
    </Link>
  );
}
