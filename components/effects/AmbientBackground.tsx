import { siteConfig } from "@/lib/config/site";
import { Glow } from "@/components/effects/Glow";
import { GridBackground } from "@/components/effects/GridBackground";
import { NoiseOverlay } from "@/components/effects/NoiseOverlay";

export function AmbientBackground() {
  const { noise, grid, glow } = siteConfig.effects;
  if (!noise && !grid && !glow) return null;
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden">
      <NoiseOverlay disabled={!noise} />
      <GridBackground disabled={!grid} />
      {glow ? <Glow position="top" accent="primary" /> : null}
    </div>
  );
}
