import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

export function BentoGrid({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  return <div className={cn("grid grid-cols-1 gap-px border border-border bg-border md:grid-cols-6", className)}>{children}</div>;
}

export function BentoCell({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  return <div className={cn("bg-background p-6 sm:p-8", className)}>{children}</div>;
}
