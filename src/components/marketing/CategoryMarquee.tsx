"use client";

import { useState } from "react";
import { Pause, Play } from "lucide-react";

const ITEMS = [
  "Plomería",
  "Electricidad",
  "Carpintería",
  "Limpieza",
  "Pintura",
  "Refrigeración",
  "Herrería",
  "Jardinería",
];

export function CategoryMarquee() {
  const [paused, setPaused] = useState(false);

  return (
    <div className="lp-marquee" data-paused={paused ? "true" : "false"}>
      <p className="sr-only">Categorías del directorio: {ITEMS.join(", ")}.</p>

      <div className="lp-marquee-track" aria-hidden="true">
        {[0, 1].map((group) => (
          <div className="lp-marquee-group" key={group}>
            {ITEMS.map((item) => (
              <span className="lp-marquee-unit" key={item}>
                <span className="lp-marquee-item">{item}</span>
                <span className="lp-marquee-sep" />
              </span>
            ))}
          </div>
        ))}
      </div>

      <button
        type="button"
        className="lp-marquee-toggle"
        onClick={() => setPaused((value) => !value)}
        aria-pressed={paused}
        aria-label={
          paused ? "Reanudar la animación de categorías" : "Pausar la animación de categorías"
        }
      >
        {paused ? <Play aria-hidden="true" size={13} /> : <Pause aria-hidden="true" size={13} />}
      </button>
    </div>
  );
}
