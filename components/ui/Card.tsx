import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

export function Card({
  children,
  className,
  interactive = false,
}: {
  children: ReactNode;
  className?: string;
  interactive?: boolean;
}) {
  return (
    <div
      className={cn(
        "rounded-[var(--radius)] border border-border bg-surface",
        interactive && "transition-[background-color,border-color] duration-200 hover:border-foreground/30 hover:bg-surface-hover",
        className,
      )}
    >
      {children}
    </div>
  );
}
