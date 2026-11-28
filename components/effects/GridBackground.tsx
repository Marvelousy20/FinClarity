import { cn } from "@/lib/utils";

export function GridBackground({ className, disabled = false }: { className?: string; disabled?: boolean }) {
  if (disabled) return null;
  return (
    <div
      aria-hidden
      className={cn("pointer-events-none absolute inset-0", className)}
      style={{
        backgroundImage:
          "linear-gradient(to right, rgba(20, 28, 36, 0.06) 1px, transparent 1px), linear-gradient(to bottom, rgba(20, 28, 36, 0.06) 1px, transparent 1px)",
        backgroundSize: "80px 80px",
        maskImage: "linear-gradient(to bottom, black, transparent 85%)",
      }}
    />
  );
}
