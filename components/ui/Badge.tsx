import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

export function Badge({
  children,
  tone = "neutral",
  className,
}: {
  children: ReactNode;
  tone?: "neutral" | "positive" | "caution" | "outline";
  className?: string;
}) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-[var(--radius)] border px-2 py-0.5 font-mono text-[11px] uppercase tracking-[0.14em]",
        tone === "neutral" && "border-border bg-muted text-foreground",
        tone === "positive" && "border-primary/30 bg-primary/10 text-primary",
        tone === "caution" && "border-caution/30 bg-caution/10 text-caution",
        tone === "outline" && "border-border bg-transparent text-muted-foreground",
        className,
      )}
    >
      {children}
    </span>
  );
}
