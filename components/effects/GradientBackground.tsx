import { cn } from "@/lib/utils";

export function GradientBackground({
  intensity = "subtle",
  position = "top",
  accent = "primary",
  className,
}: {
  intensity?: "none" | "subtle" | "medium";
  position?: "top" | "center" | "bottom";
  accent?: "primary" | "neutral";
  className?: string;
}) {
  if (intensity === "none") return null;
  const origin = position === "top" ? "50% -10%" : position === "bottom" ? "50% 120%" : "50% 40%";
  const color =
    accent === "primary"
      ? "color-mix(in srgb, var(--primary) 18%, transparent)"
      : "color-mix(in srgb, var(--foreground) 8%, transparent)";
  return (
    <div
      aria-hidden
      className={cn("pointer-events-none absolute inset-0", intensity === "subtle" ? "opacity-70" : "opacity-100", className)}
      style={{
        background: `radial-gradient(60% 50% at ${origin}, ${color}, transparent 70%)`,
      }}
    />
  );
}
