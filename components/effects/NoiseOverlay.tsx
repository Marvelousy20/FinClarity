import { cn } from "@/lib/utils";

export function NoiseOverlay({ className, disabled = false }: { className?: string; disabled?: boolean }) {
  if (disabled) return null;
  return (
    <div
      aria-hidden
      className={cn("pointer-events-none absolute inset-0 opacity-50 mix-blend-multiply", className)}
      style={{
        backgroundImage:
          "radial-gradient(rgba(20, 28, 36, 0.18) 0.6px, transparent 0.6px)",
        backgroundSize: "3px 3px",
      }}
    />
  );
}
