import Link from "next/link";
import { siteConfig } from "@/lib/config/site";
import { cn } from "@/lib/utils";

export function Logo({ href = "/", className, tone = "default" }: { href?: string; className?: string; tone?: "default" | "inverse" }) {
  return (
    <Link href={href} className={cn("inline-flex items-center gap-2.5", className)} aria-label={siteConfig.brand.name}>
      <span
        aria-hidden
        className={cn(
          "relative grid size-4 place-items-center border",
          tone === "inverse" ? "border-background/70" : "border-foreground/80",
        )}
      >
        <span className="size-1.5 bg-primary" />
      </span>
      <span className={cn("text-[15px] font-medium tracking-[-0.02em]", tone === "inverse" && "text-background")}>
        {siteConfig.brand.wordmark}
        <span className={cn("ml-1.5 font-mono text-[11px] tracking-[0.16em]", tone === "inverse" ? "text-background/70" : "text-muted-foreground")}>
          {siteConfig.brand.mark}
        </span>
      </span>
    </Link>
  );
}
