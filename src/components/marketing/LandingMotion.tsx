"use client";

import { gsap } from "gsap";
import { useGSAP } from "@gsap/react";
import { DrawSVGPlugin } from "gsap/DrawSVGPlugin";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import { TextPlugin } from "gsap/TextPlugin";

gsap.registerPlugin(useGSAP, DrawSVGPlugin, ScrollTrigger, SplitText, TextPlugin);

function animateHero() {
  const title = document.querySelector<HTMLElement>("#hero-title");
  let split: SplitText | undefined;
  if (title) {
    split = SplitText.create(title, {
      type: "words,chars",
      mask: "chars",
      smartWrap: true,
      autoSplit: true,
      onSplit(self) {
        return gsap.fromTo(
          self.chars,
          { autoAlpha: 0, yPercent: 90 },
          {
            autoAlpha: 1,
            yPercent: 0,
            duration: 0.48,
            stagger: 0.025,
            delay: 0.12,
            ease: "power3.out",
          },
        );
      },
    });
  }

  gsap.fromTo(
    ".landing-hero-copy .landing-overline",
    { autoAlpha: 0, x: -20 },
    { autoAlpha: 1, x: 0, duration: 0.65, ease: "power3.out", clearProps: "all" },
  );
  gsap.fromTo(
    [".landing-lead", ".landing-actions", ".landing-hero-note"],
    { autoAlpha: 0, y: 26 },
    {
      autoAlpha: 1,
      y: 0,
      duration: 0.7,
      stagger: 0.13,
      delay: 0.5,
      ease: "power3.out",
      clearProps: "all",
    },
  );

  const visual = document.querySelector<HTMLElement>(".landing-hero-visual");
  if (visual) {
    const phone = visual.querySelector<HTMLElement>(".landing-hero-phone");
    const tile = visual.querySelector<HTMLElement>(".landing-category-water");
    const tap = visual.querySelector<HTMLElement>(".landing-phone-tap");
    const route = visual.querySelector<SVGPathElement>(".landing-route-draw");
    const node = visual.querySelectorAll<SVGCircleElement>(".landing-route-node");
    const note = visual.querySelector<HTMLElement>(".landing-floating-note");
    const timeline = gsap.timeline({
      scrollTrigger: { trigger: visual, start: "top 78%", once: true },
    });
    if (phone) {
      timeline.fromTo(
        phone,
        { autoAlpha: 0, y: 75, rotationY: -13, rotationZ: -5, scale: 0.92 },
        {
          autoAlpha: 1,
          y: 0,
          rotationY: 0,
          rotationZ: 3,
          scale: 1,
          duration: 1.15,
          ease: "power3.out",
          clearProps: "all",
        },
        0,
      );
    }
    if (route) {
      timeline.fromTo(
        route,
        { drawSVG: "0%" },
        { drawSVG: "100%", duration: 1.45, ease: "power2.inOut" },
        0.25,
      );
    }
    timeline.fromTo(
      node,
      { autoAlpha: 0, scale: 0, transformOrigin: "50% 50%" },
      { autoAlpha: 1, scale: 1, duration: 0.45, stagger: 0.16, ease: "back.out(1.7)" },
      0.78,
    );
    if (tile && tap) {
      timeline.to(
        tile,
        {
          backgroundColor: "#ffdc7a",
          borderColor: "#d18e0e",
          scale: 1.045,
          duration: 0.28,
          ease: "power2.out",
        },
        1.05,
      );
      timeline.fromTo(
        tap,
        { autoAlpha: 0, scale: 0.4, transformOrigin: "50% 50%" },
        { autoAlpha: 1, scale: 1, duration: 0.32, ease: "power2.out" },
        1.12,
      );
      timeline.fromTo(
        tap.querySelectorAll("circle:not(:last-child)"),
        { drawSVG: "0%" },
        { drawSVG: "100%", duration: 0.48, stagger: 0.08, ease: "none" },
        1.14,
      );
      timeline.to(tap, { autoAlpha: 0, scale: 1.5, duration: 0.38 }, 1.6);
      timeline.to(tile, { scale: 1, duration: 0.25 }, 1.7);
    }
    if (note) {
      timeline.fromTo(
        note,
        { autoAlpha: 0, x: 24, scale: 0.9 },
        { autoAlpha: 1, x: 0, scale: 1, duration: 0.55, ease: "back.out(1.5)", clearProps: "all" },
        1.6,
      );
    }
  }
  return () => split?.revert();
}

function animateSectionRoutes() {
  gsap.utils.toArray<SVGPathElement>(".landing-section-route-draw").forEach((path) => {
    const section = path.closest("section");
    if (!section) return;
    const traveler = path.parentElement?.querySelector<SVGCircleElement>(".landing-route-traveler");
    const length = path.getTotalLength();
    const position = { progress: 0 };
    gsap.fromTo(
      path,
      { drawSVG: "0%" },
      {
        drawSVG: "100%",
        ease: "none",
        scrollTrigger: {
          trigger: section,
          start: "bottom 100%",
          end: "bottom 5%",
          scrub: 0.9,
        },
      },
    );
    if (traveler) {
      gsap.to(position, {
        progress: 1,
        ease: "none",
        scrollTrigger: {
          trigger: section,
          start: "bottom 100%",
          end: "bottom 5%",
          scrub: 0.9,
        },
        onUpdate: () => {
          const point = path.getPointAtLength(length * position.progress);
          traveler.setAttribute("cx", String(point.x));
          traveler.setAttribute("cy", String(point.y));
          traveler.style.opacity = position.progress > 0 && position.progress < 1 ? "1" : "0";
        },
      });
    }
  });
}

function animateSections() {
  gsap.fromTo(
    ".landing-trust-list span",
    { autoAlpha: 0, y: 28, rotation: -2 },
    {
      autoAlpha: 1,
      y: 0,
      rotation: 0,
      duration: 0.95,
      stagger: 0.16,
      ease: "power3.out",
      scrollTrigger: { trigger: ".landing-trust", start: "top 82%", once: true },
    },
  );
  gsap.utils.toArray<HTMLElement>(".landing-section-head").forEach((head) => {
    const title = head.querySelector("h2");
    const eyebrow = head.querySelector(".landing-overline");
    const copy = head.querySelector("p:last-child");
    const timeline = gsap.timeline({
      scrollTrigger: { trigger: head, start: "top 84%", once: true },
    });
    if (eyebrow)
      timeline.fromTo(
        eyebrow,
        { autoAlpha: 0, x: -36 },
        { autoAlpha: 1, x: 0, duration: 0.75, ease: "power3.out" },
      );
    if (title) {
      timeline.fromTo(
        title,
        { autoAlpha: 0, y: 54, clipPath: "inset(0 0 100% 0)" },
        { autoAlpha: 1, y: 0, clipPath: "inset(0 0 0% 0)", duration: 1.15, ease: "power3.out" },
        0.18,
      );
    }
    if (copy)
      timeline.fromTo(
        copy,
        { autoAlpha: 0, y: 28 },
        { autoAlpha: 1, y: 0, duration: 0.85, ease: "power2.out" },
        0.72,
      );
  });

  const featureCards = gsap.utils.toArray<HTMLElement>(".landing-feature");
  const features = gsap.timeline({
    scrollTrigger: { trigger: ".landing-feature-grid", start: "top 83%", once: true },
  });
  features.fromTo(
    featureCards,
    { autoAlpha: 0, y: 68, rotationX: 10, transformOrigin: "50% 100%" },
    { autoAlpha: 1, y: 0, rotationX: 0, duration: 1, stagger: 0.22, ease: "power3.out" },
  );
  features.fromTo(
    ".landing-feature-glyph [data-draw-path]",
    { drawSVG: "0%" },
    { drawSVG: "100%", duration: 1.1, stagger: 0.16, ease: "power2.inOut" },
    0.38,
  );

  const setup = gsap.timeline({
    scrollTrigger: { trigger: ".landing-setup", start: "top 83%", once: true },
  });
  setup.fromTo(
    ".landing-setup-intro > *",
    { autoAlpha: 0, x: -42 },
    { autoAlpha: 1, x: 0, stagger: 0.18, duration: 0.85, ease: "power3.out" },
  );
  setup.fromTo(
    ".landing-setup-list article",
    { autoAlpha: 0, x: 56 },
    { autoAlpha: 1, x: 0, stagger: 0.32, duration: 0.9, ease: "power3.out" },
    0.58,
  );

  const pricing = gsap.timeline({
    scrollTrigger: { trigger: ".landing-pricing-grid", start: "top 82%", once: true },
  });
  pricing.fromTo(
    ".landing-pricing-intro > *",
    { autoAlpha: 0, x: -34 },
    { autoAlpha: 1, x: 0, duration: 0.8, stagger: 0.2, ease: "power3.out" },
  );
  pricing.fromTo(
    ".landing-price-panel",
    { autoAlpha: 0, y: 85, rotationX: 8, transformOrigin: "50% 100%" },
    { autoAlpha: 1, y: 0, rotationX: 0, duration: 1.15, ease: "power3.out" },
    0.28,
  );
  pricing.fromTo(
    ".landing-price-panel li",
    { autoAlpha: 0, x: 20 },
    { autoAlpha: 1, x: 0, duration: 0.55, stagger: 0.13, ease: "power2.out" },
    0.82,
  );

  const faq = gsap.timeline({
    scrollTrigger: { trigger: ".landing-faq-grid", start: "top 84%", once: true },
  });
  faq.fromTo(
    ".landing-faq-grid > div:first-child > *",
    { autoAlpha: 0, y: 36 },
    { autoAlpha: 1, y: 0, duration: 0.85, stagger: 0.2, ease: "power3.out" },
  );
  faq.fromTo(
    ".landing-faq-list details",
    { autoAlpha: 0, x: 44 },
    { autoAlpha: 1, x: 0, duration: 0.9, stagger: 0.23, ease: "power3.out" },
    0.3,
  );

  const final = gsap.timeline({
    scrollTrigger: { trigger: ".landing-final", start: "top 87%", once: true },
  });
  final.fromTo(
    ".landing-final-copy > *",
    { autoAlpha: 0, y: 64, clipPath: "inset(0 0 100% 0)" },
    {
      autoAlpha: 1,
      y: 0,
      clipPath: "inset(0 0 0% 0)",
      duration: 1,
      stagger: 0.2,
      ease: "power3.out",
    },
  );
  final.fromTo(
    ".landing-final-art",
    { autoAlpha: 0, scale: 0.78, rotation: -12 },
    { autoAlpha: 1, scale: 1, rotation: 0, duration: 1.45, ease: "power3.out" },
    0.28,
  );
  final.fromTo(
    ".landing-final-network-path",
    { drawSVG: "0%" },
    { drawSVG: "100%", duration: 1.7, ease: "power2.inOut" },
    0.65,
  );
  final.fromTo(
    ".landing-final-network-node, .landing-final-satellite",
    { autoAlpha: 0, scale: 0.4, transformOrigin: "50% 50%" },
    { autoAlpha: 1, scale: 1, duration: 0.65, stagger: 0.17, ease: "back.out(1.4)" },
    1.08,
  );

  gsap.fromTo(
    ".landing-footer-signature",
    { clipPath: "inset(0 100% 0 0)", y: 70 },
    {
      clipPath: "inset(0 0% 0 0)",
      y: 0,
      ease: "none",
      scrollTrigger: { trigger: ".landing-footer", start: "top 100%", end: "top 5%", scrub: 0.9 },
    },
  );
  gsap.fromTo(
    ".landing-footer-main > *, .landing-footer-base",
    { autoAlpha: 0, y: 45 },
    {
      autoAlpha: 1,
      y: 0,
      duration: 1.05,
      stagger: 0.19,
      ease: "power3.out",
      scrollTrigger: { trigger: ".landing-footer-main", start: "top 83%", once: true },
    },
  );
}

function animateFinalPointer() {
  const section = document.querySelector<HTMLElement>(".landing-final");
  const art = section?.querySelector<HTMLElement>(".landing-final-art");
  const glow = section?.querySelector<HTMLElement>(".landing-final-glow");
  if (!section || !art || !glow) return;
  const moveX = gsap.quickTo(art, "x", { duration: 0.7, ease: "power3.out" });
  const moveY = gsap.quickTo(art, "y", { duration: 0.7, ease: "power3.out" });
  const rotate = gsap.quickTo(art, "rotation", { duration: 0.8, ease: "power3.out" });
  const glowX = gsap.quickTo(glow, "x", { duration: 0.9, ease: "power2.out" });
  const glowY = gsap.quickTo(glow, "y", { duration: 0.9, ease: "power2.out" });
  const onMove = (event: PointerEvent) => {
    const rect = section.getBoundingClientRect();
    const x = (event.clientX - rect.left) / rect.width - 0.5;
    const y = (event.clientY - rect.top) / rect.height - 0.5;
    moveX(x * 44);
    moveY(y * 32);
    rotate(x * 7);
    glowX(x * 72);
    glowY(y * 58);
  };
  const onLeave = () => {
    moveX(0);
    moveY(0);
    rotate(0);
    glowX(0);
    glowY(0);
  };
  section.addEventListener("pointermove", onMove);
  section.addEventListener("pointerleave", onLeave);
  return () => {
    section.removeEventListener("pointermove", onMove);
    section.removeEventListener("pointerleave", onLeave);
  };
}

function animateStoryDesktop() {
  const visual = document.querySelector<HTMLElement>(".landing-story-visual");
  if (!visual) return;
  const home = visual.querySelector<HTMLElement>(".landing-phone-home");
  const list = visual.querySelector<HTMLElement>(".landing-phone-list");
  const profile = visual.querySelector<HTMLElement>(".landing-phone-profile");
  const message = visual.querySelector<HTMLElement>(".landing-phone-message");
  const category = visual.querySelector<HTMLElement>(".landing-category-water");
  const tap = visual.querySelector<HTMLElement>(".landing-phone-tap");
  const provider = visual.querySelector<HTMLElement>(".landing-provider-selected");
  const action = visual.querySelector<HTMLElement>(".landing-profile-action");
  const messageText = visual.querySelector<HTMLElement>(".landing-message-text");
  const progress = Array.from(visual.querySelectorAll<HTMLElement>("[data-progress-step]"));
  if (
    !home ||
    !list ||
    !profile ||
    !message ||
    !category ||
    !tap ||
    !provider ||
    !action ||
    !messageText
  )
    return;

  const fullMessage = messageText.textContent?.replace(/\s+/g, " ").trim() ?? "";
  gsap.set([list, profile, message], { autoAlpha: 0, yPercent: 7 });
  gsap.set(tap, { autoAlpha: 0, scale: 0.3, transformOrigin: "50% 50%" });
  gsap.set(progress.slice(1), { scaleX: 0 });
  gsap.set(messageText, { text: "" });

  const timeline = gsap.timeline({
    scrollTrigger: {
      trigger: ".landing-story-grid",
      endTrigger: ".landing-story-step:last-child",
      start: "top 60%",
      end: "bottom 28%",
      scrub: 0.85,
      invalidateOnRefresh: true,
    },
  });
  timeline.to({}, { duration: 0.58 }, 0);
  timeline.to(
    category,
    { backgroundColor: "#ffdc7a", borderColor: "#d18e0e", scale: 1.055, duration: 0.24 },
    0.58,
  );
  timeline.fromTo(
    tap,
    { autoAlpha: 0, scale: 0.3 },
    { autoAlpha: 1, scale: 1, duration: 0.24 },
    0.64,
  );
  timeline.fromTo(
    tap.querySelectorAll("circle:not(:last-child)"),
    { drawSVG: "0%" },
    { drawSVG: "100%", duration: 0.28, stagger: 0.07 },
    0.66,
  );
  timeline.to(tap, { autoAlpha: 0, scale: 1.5, duration: 0.28 }, 0.95);
  timeline.to(category, { scale: 1, duration: 0.2 }, 1.02);
  timeline.to({}, { duration: 0.42 }, 1.22);

  timeline.to(home, { autoAlpha: 0, yPercent: -10, duration: 0.65, ease: "power1.inOut" }, 1.64);
  timeline.to(list, { autoAlpha: 1, yPercent: 0, duration: 0.65, ease: "power1.inOut" }, 1.64);
  timeline.fromTo(
    list.querySelectorAll(".landing-list-header > *, .landing-provider"),
    { autoAlpha: 0, y: 24 },
    { autoAlpha: 1, y: 0, duration: 0.42, stagger: 0.13, ease: "power2.out" },
    1.98,
  );
  timeline.to(progress[1], { scaleX: 1, backgroundColor: "#d18e0e", duration: 0.58 }, 1.8);
  timeline.to(
    provider,
    { backgroundColor: "#fff3d0", outlineColor: "#e8bd55", scale: 1.025, duration: 0.45 },
    2.46,
  );
  timeline.to({}, { duration: 0.38 }, 2.71);

  timeline.to(list, { autoAlpha: 0, xPercent: -24, duration: 0.68, ease: "power1.inOut" }, 3.09);
  timeline.to(profile, { autoAlpha: 1, yPercent: 0, duration: 0.68, ease: "power1.inOut" }, 3.09);
  timeline.fromTo(
    profile.querySelectorAll(
      ".landing-profile-avatar, h4, .landing-profile-rating, .landing-profile-detail, .landing-profile-action",
    ),
    { autoAlpha: 0, y: 28, scale: 0.93 },
    { autoAlpha: 1, y: 0, scale: 1, duration: 0.48, stagger: 0.11, ease: "power2.out" },
    3.42,
  );
  timeline.to(progress[2], { scaleX: 1, backgroundColor: "#d18e0e", duration: 0.58 }, 3.27);
  timeline.to(action, { scale: 1.08, backgroundColor: "#ffd263", duration: 0.22 }, 4.1);
  timeline.to(action, { scale: 1, duration: 0.18 }, 4.32);
  timeline.to({}, { duration: 0.22 }, 4.5);

  timeline.to(profile, { autoAlpha: 0, xPercent: -24, duration: 0.68, ease: "power1.inOut" }, 4.72);
  timeline.to(message, { autoAlpha: 1, yPercent: 0, duration: 0.68, ease: "power1.inOut" }, 4.72);
  timeline.to(progress[3], { scaleX: 1, backgroundColor: "#d18e0e", duration: 0.58 }, 4.86);
  timeline.to(messageText, { text: fullMessage, duration: 1.18, ease: "none" }, 5.08);
  timeline.to({}, { duration: 0.85 }, 5.94);

  gsap.utils.toArray<HTMLElement>(".landing-story-step").forEach((step) => {
    ScrollTrigger.create({
      trigger: step,
      start: "top 65%",
      end: "bottom 37%",
      toggleClass: { targets: step, className: "is-active" },
    });
  });
}

function animateStoryMobile() {
  gsap.utils.toArray<HTMLElement>(".landing-step-demo").forEach((demo) => {
    const phone = demo.querySelector<HTMLElement>(".landing-phone");
    if (!phone) return;
    gsap.fromTo(
      phone,
      { autoAlpha: 0, y: 68, scale: 0.9 },
      {
        autoAlpha: 1,
        y: 0,
        scale: 1,
        ease: "power1.out",
        scrollTrigger: { trigger: demo, start: "top 92%", end: "center 53%", scrub: 0.6 },
      },
    );
  });
}

export function LandingMotion() {
  useGSAP(() => {
    const media = gsap.matchMedia();
    media.add(
      {
        reduce: "(prefers-reduced-motion: reduce)",
        desktop: "(min-width: 701px)",
        finePointer: "(hover: hover) and (pointer: fine)",
      },
      (context) => {
        if (context.conditions?.reduce) return;
        const cleanupHero = animateHero();
        animateSectionRoutes();
        animateSections();
        if (context.conditions?.desktop) animateStoryDesktop();
        else animateStoryMobile();
        const cleanupPointer = context.conditions?.finePointer ? animateFinalPointer() : undefined;
        ScrollTrigger.refresh();
        return () => {
          cleanupHero();
          cleanupPointer?.();
        };
      },
    );
    return () => media.revert();
  }, []);
  return null;
}
