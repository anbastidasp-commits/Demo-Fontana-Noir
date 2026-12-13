"use client";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

declare global {
  interface Window {
    __lenis?: import("lenis").default;
    __fontanaReady?: boolean;
  }
}

/** Ejecuta cb cuando el preloader termina (o de inmediato si ya terminó). */
export function onReady(cb: () => void) {
  if (typeof window === "undefined") return () => {};
  if (window.__fontanaReady) {
    cb();
    return () => {};
  }
  const h = () => cb();
  window.addEventListener("fontana:ready", h, { once: true });
  return () => window.removeEventListener("fontana:ready", h);
}

export function scrollToHash(href: string) {
  const el = document.querySelector(href) as HTMLElement | null;
  if (!el) return;
  if (window.__lenis) window.__lenis.scrollTo(el, { duration: 1.6, offset: 0 });
  else el.scrollIntoView({ behavior: "smooth" });
}

export { gsap, ScrollTrigger };
