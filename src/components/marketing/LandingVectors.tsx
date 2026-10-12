type ServiceName = "water" | "electric" | "wood" | "clean";

export function ServiceGlyph({ name }: { name: ServiceName }) {
  const shared = {
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.8,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
  };
  return (
    <svg
      viewBox="0 0 32 32"
      role="img"
      aria-label={
        name === "water"
          ? "Plomería"
          : name === "electric"
            ? "Electricidad"
            : name === "wood"
              ? "Carpintería"
              : "Limpieza"
      }
      {...shared}
    >
      {name === "water" && (
        <>
          <path d="M8 6h9a4 4 0 0 1 4 4v6" />
          <path d="M11 6v5m-3-5v5m-2 0h7" />
          <path d="M17 16h8m-4-3v6" />
          <path d="M21 20c-2.4 3.2-3.3 4.5-3.3 5.7a3.3 3.3 0 0 0 6.6 0c0-1.2-.9-2.5-3.3-5.7Z" />
        </>
      )}
      {name === "electric" && (
        <>
          <path d="m17 3-9 15h7l-2 11 11-17h-8l1-9Z" />
          <path d="M5 26h5m13-20h4" />
        </>
      )}
      {name === "wood" && (
        <>
          <path d="M5 7h22v18H5z" />
          <path d="M11 7v18m10-18v18" />
          <path d="M11 12c2 1.5 3 1.5 5 0s3-1.5 5 0" />
          <path d="M12 20c1.5-1.5 3.5-1.5 5 0" />
        </>
      )}
      {name === "clean" && (
        <>
          <path d="M17 4v4m0 16v4M4 16h4m17 0h3M7.6 6.6l2.8 2.8m13.2 13.2-2.8-2.8m2.8-13.2-2.8 2.8M7.6 25.4l2.8-2.8" />
          <path d="m17 9 1.7 5.3L24 16l-5.3 1.7L17 23l-1.7-5.3L10 16l5.3-1.7L17 9Z" />
        </>
      )}
    </svg>
  );
}

export function HeroRoute() {
  return (
    <svg className="landing-hero-route" viewBox="0 0 620 670" fill="none" aria-hidden="true">
      <path
        className="landing-route-ghost"
        d="M71 493C7 429 18 318 94 269c73-47 115 12 159-57 54-87 90-164 194-145 87 16 142 79 130 161-8 52-57 70-45 120 10 46 71 69 51 139-18 65-85 102-163 85-54-11-75-49-129-35-89 23-157 24-220-44Z"
      />
      <path
        className="landing-route-draw"
        data-draw-path
        d="M71 493C7 429 18 318 94 269c73-47 115 12 159-57 54-87 90-164 194-145 87 16 142 79 130 161-8 52-57 70-45 120 10 46 71 69 51 139-18 65-85 102-163 85-54-11-75-49-129-35-89 23-157 24-220-44Z"
      />
      <circle className="landing-route-node" cx="94" cy="269" r="8" />
      <circle className="landing-route-node" cx="447" cy="67" r="8" />
      <circle className="landing-route-node" cx="583" cy="487" r="8" />
    </svg>
  );
}

export function SectionRoute({ variant = "light" }: { variant?: "light" | "dark" }) {
  return (
    <svg
      className={`landing-section-route landing-section-route-${variant}`}
      viewBox="0 0 1200 80"
      preserveAspectRatio="none"
      fill="none"
      aria-hidden="true"
    >
      <path
        className="landing-section-route-ghost"
        d="M0 51h240c52 0 54-30 105-30h130c60 0 61 37 120 37h160c48 0 50-24 101-24h344"
      />
      <path
        className="landing-section-route-draw"
        data-draw-path
        d="M0 51h240c52 0 54-30 105-30h130c60 0 61 37 120 37h160c48 0 50-24 101-24h344"
      />
      <circle cx="345" cy="21" r="5" />
      <circle cx="755" cy="58" r="5" />
      <circle className="landing-route-traveler" cx="0" cy="51" r="8" />
    </svg>
  );
}

export function FinalConstellation() {
  return (
    <div className="landing-final-art" aria-hidden="true">
      <div className="landing-final-glow" />
      <svg className="landing-final-network" viewBox="0 0 560 520" fill="none">
        <circle className="landing-final-ring landing-final-ring-outer" cx="280" cy="260" r="212" />
        <circle className="landing-final-ring landing-final-ring-inner" cx="280" cy="260" r="146" />
        <path
          className="landing-final-network-path"
          d="M95 172 280 260l182-101M280 260l100 190M280 260 132 395"
        />
        <circle className="landing-final-network-node" cx="95" cy="172" r="8" />
        <circle className="landing-final-network-node" cx="462" cy="159" r="8" />
        <circle className="landing-final-network-node" cx="380" cy="450" r="8" />
        <circle className="landing-final-network-node" cx="132" cy="395" r="8" />
      </svg>
      <span className="landing-final-satellite landing-final-satellite-one">01 · TU EDIFICIO</span>
      <span className="landing-final-satellite landing-final-satellite-two">02 · VECINOS</span>
      <span className="landing-final-satellite landing-final-satellite-three">03 · CONTACTOS</span>
      <div className="landing-final-core">
        <span className="landing-final-core-mark">L</span>
        <span>Todo conectado.</span>
      </div>
    </div>
  );
}

export function FeatureGlyph({ index }: { index: number }) {
  return (
    <svg className="landing-feature-glyph" viewBox="0 0 96 96" fill="none" aria-hidden="true">
      <rect x="8" y="8" width="80" height="80" rx="20" />
      {index === 0 && (
        <>
          <path data-draw-path d="M25 40h46M25 51h31M25 62h22" />
          <circle cx="67" cy="62" r="9" />
          <path data-draw-path d="m73 68 7 7" />
        </>
      )}
      {index === 1 && (
        <>
          <path data-draw-path d="M48 22 68 30v17c0 13-8 22-20 27-12-5-20-14-20-27V30l20-8Z" />
          <path data-draw-path d="m39 48 7 7 12-14" />
        </>
      )}
      {index === 2 && (
        <>
          <path data-draw-path d="M26 61h44M26 49h34M26 37h22" />
          <path data-draw-path d="m68 35 3 7 8 1-6 5 2 8-7-4-7 4 2-8-6-5 8-1 3-7Z" />
        </>
      )}
    </svg>
  );
}
