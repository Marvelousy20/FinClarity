import { cn } from "@/lib/utils";

export function Glow({
  position = "top",
  accent = "primary",
  className,
}: {
  position?: "top" | "center" | "bottom";
  accent?: "primary" | "neutral";
  className?: string;
}) {
  const origin = position === "top" ? "top-[-20%]" : position === "bottom" ? "bottom-[-20%]" : "top-1/3";
  return (
    <div
      aria-hidden
      className={cn("pointer-events-none absolute left-1/2 h-64 w-[42rem] -translate-x-1/2 rounded-full blur-3xl", origin, className)}
      style={{
        background:
          accent === "primary"
            ? "color-mix(in srgb, var(--primary) 16%, transparent)"
            : "color-mix(in srgb, var(--foreground) 8%, transparent)",
      }}
    />
  );
}
