export default function PortfolioHeroBackground() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-x-0 top-[var(--site-header-height)] bottom-0 -z-1 mix-blend-screen"
    >
      <div className="portfolio-black-hole-backdrop" />
    </div>
  );
}
