import type { ReactNode } from "react";

export function DemoNote({ children }: { children: ReactNode }) {
  return (
    <div className="flex flex-col gap-1 border border-border bg-surface px-3 py-2 sm:flex-row sm:items-baseline sm:gap-3">
      <span className="eyebrow shrink-0 text-foreground">Sample</span>
      <p className="text-sm leading-relaxed text-muted-foreground">{children}</p>
    </div>
  );
}
