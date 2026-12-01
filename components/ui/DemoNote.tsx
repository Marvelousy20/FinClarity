import type { ReactNode } from "react";

export function DemoNote({ children }: { children: ReactNode }) {
  return (
    <div className="border border-border bg-surface px-3 py-2">
      <p className="text-sm leading-relaxed text-muted-foreground">{children}</p>
    </div>
  );
}
