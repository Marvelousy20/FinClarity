import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

export function Container({
  children,
  className,
  width = "default",
}: {
  children: ReactNode;
  className?: string;
  width?: "default" | "narrow" | "wide";
}) {
  const max =
    width === "narrow" ? "max-w-[760px]" : width === "wide" ? "max-w-[1440px]" : "max-w-[1240px]";

  return <div className={cn("mx-auto w-full px-5 sm:px-8 lg:px-16 xl:px-20", max, className)}>{children}</div>;
}
