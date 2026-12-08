import Galaxy from "@/components/ui/galaxy";

export default function PortfolioHeroBackground() {
  return (
    <>
      <Galaxy
        aria-hidden="true"
        className="portfolio-galaxy"
        starColors={["#dcecff", "#9da6ff", "#b7f3ff"]}
        density={0.85}
        layers={2}
        glowIntensity={0.26}
        flareIntensity={0.42}
        rotationSpeed={0.012}
        starSpeed={0.17}
        opacity={0.65}
        dpr={0.6}
        maxPixels={250_000}
        maxFps={30}
        mouseRepulsion={false}
        clickWarp={false}
        intro={false}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-x-0 top-[var(--site-header-height)] bottom-0 -z-1 mix-blend-screen"
      >
        <div className="portfolio-black-hole-backdrop" />
      </div>
    </>
  );
}
