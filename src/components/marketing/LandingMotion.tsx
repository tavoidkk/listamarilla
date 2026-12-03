"use client";

import { gsap } from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(useGSAP, ScrollTrigger);

/**
 * Movimiento de la landing.
 * Una sola gramática: máscaras, desplazamientos cortos y reglas que se dibujan.
 * Todo el bloque vive dentro de prefers-reduced-motion para que sin movimiento
 * el contenido quede visible y completo.
 */
export function LandingMotion() {
  useGSAP(() => {
    const media = gsap.matchMedia();

    media.add("(prefers-reduced-motion: no-preference)", () => {
      const hero = gsap.timeline({ defaults: { ease: "power3.out" } });

      hero
        .from(".lp-hero-copy .lp-kicker", { autoAlpha: 0, y: 10, duration: 0.5 }, 0)
        .from(
          ".lp-display",
          { autoAlpha: 0, yPercent: 6, clipPath: "inset(0 0 100% 0)", duration: 1 },
          0.05,
        )
        .from(
          ".lp-lead, .lp-actions, .lp-facts",
          { autoAlpha: 0, y: 18, duration: 0.7, stagger: 0.08 },
          0.3,
        )
        .from(".lp-index", { autoAlpha: 0, y: 34, duration: 0.85 }, 0.2)
        .from(".lp-index-row", { autoAlpha: 0, x: -12, duration: 0.35, stagger: 0.05 }, 0.55)
        .from(".lp-index-foot", { autoAlpha: 0, duration: 0.5 }, 0.9);

      gsap.utils.toArray<HTMLElement>("[data-reveal]").forEach((element) => {
        gsap.from(element, {
          autoAlpha: 0,
          y: 26,
          duration: 0.75,
          ease: "power3.out",
          scrollTrigger: {
            trigger: element,
            start: "top 90%",
            once: true,
          },
        });
      });

      const progress = document.querySelector<HTMLElement>("[data-how-progress]");
      if (progress) {
        gsap.fromTo(
          progress,
          { scaleX: 0 },
          {
            scaleX: 1,
            ease: "none",
            scrollTrigger: {
              trigger: ".lp-how",
              start: "top 75%",
              end: "bottom 55%",
              scrub: 0.6,
            },
          },
        );
      }

      const wordmark = document.querySelector<HTMLElement>(".mk-wordmark");
      if (wordmark) {
        gsap.from(wordmark, {
          clipPath: "inset(0 100% 0 0)",
          duration: 1,
          ease: "power3.out",
          scrollTrigger: {
            trigger: ".mk-footer",
            start: "top 88%",
            once: true,
          },
        });
      }

      const refresh = () => ScrollTrigger.refresh();
      if (typeof document !== "undefined" && document.fonts) {
        document.fonts.ready.then(refresh).catch(() => {});
      }
    });

    return () => media.revert();
  }, []);

  return null;
}
