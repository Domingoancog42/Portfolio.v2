"use client";

import { useEffect, useState } from "react";
import { BlackHoleHeroSection } from "@/components/ui/blackhole-hero-section";

export default function PortfolioHeroBackground() {
  const [narrow, setNarrow] = useState<boolean | null>(null);

  useEffect(() => {
    const viewport = window.matchMedia("(max-width: 767px)");
    const sync = () => setNarrow(viewport.matches);
    sync();
    viewport.addEventListener("change", sync);
    return () => viewport.removeEventListener("change", sync);
  }, []);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-x-0 top-[var(--site-header-height)] bottom-0 -z-1 mix-blend-screen"
    >
      {narrow !== null && (
        <BlackHoleHeroSection
          transparent
          className="opacity-40 mask-[linear-gradient(to_bottom,transparent,black_12%,black_80%,transparent)]"
          focus={narrow ? [0.38, 0.76] : [0.36, 0.46]}
          vignette={0}
          elevation={narrow ? -7 : -5.5}
          fov={narrow ? 58 : 42}
          hotColor="#E2F5FF"
          midColor="#7475FF"
          coolColor="#263AB0"
          glow={narrow ? 0.85 : 1}
          steps={narrow ? 200 : 300}
          resolution={narrow ? 0.6 : 0.7}
          maxDpr={1}
        />
      )}
    </div>
  );
}
