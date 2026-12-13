"use client";

import { useEffect, useRef } from "react";
import { gsap } from "@/lib/gsap";
import { about } from "@/lib/content";
import { Divider, Handwrite, RevealLines } from "./ui";

/** Narguile del logo en línea (se dibuja al entrar). */
function HookahLine({ className = "" }: { className?: string }) {
  const d = [
    "M50 8h20l-4 9H54z",
    "M40 21h40l-7 6H47z",
    "M60 27v5c-4 4-4 10 0 14 4 4 4 10 0 14v6c-3 3-3 8 0 11 3 3 3 8 0 11v6",
    "M54 94h12v5c11 6 13 19 9 29H45c-4-10-2-23 9-29z",
    "M56 66C44 48 16 52 16 76c0 20 22 37 34 44",
    "M64 66c12-18 40-14 40 10 0 20-22 37-34 44",
    "M6 132h36M78 132h36",
  ];
  return (
    <svg viewBox="0 0 120 140" className={className} fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      {d.map((p, i) => (
        <path key={i} d={p} pathLength={1} data-draw style={{ strokeDasharray: 1, strokeDashoffset: 1 }} />
      ))}
    </svg>
  );
}

export default function About() {
  const root = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = root.current!;
    const ctx = gsap.context(() => {
      // Plato que gira dentro del círculo (La Brisa)
      gsap.fromTo(
        "[data-plate]",
        { rotate: -40, scale: 0.82 },
        { rotate: 75, scale: 1, ease: "none", scrollTrigger: { trigger: "[data-circle]", start: "top bottom", end: "bottom 30%", scrub: true } },
      );
      gsap.fromTo(
        "[data-circle]",
        { scale: 0.86 },
        { scale: 1, ease: "none", scrollTrigger: { trigger: "[data-circle]", start: "top bottom", end: "center center", scrub: true } },
      );
      // Dibujo de línea
      gsap.to("[data-draw]", {
        strokeDashoffset: 0,
        duration: 2.2,
        ease: "power2.inOut",
        stagger: 0.12,
        scrollTrigger: { trigger: "[data-hookah]", start: "top 80%" },
      });
      gsap.fromTo(
        "[data-stat]",
        { opacity: 0, y: 30 },
        { opacity: 1, y: 0, duration: 1.2, stagger: 0.1, ease: "expo.out", scrollTrigger: { trigger: "[data-stats]", start: "top 88%" } },
      );
      gsap.fromTo(
        "[data-about-body]",
        { opacity: 0, y: 24 },
        { opacity: 1, y: 0, duration: 1.2, ease: "expo.out", scrollTrigger: { trigger: "[data-about-body]", start: "top 88%" } },
      );
    }, el);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={root} className="relative overflow-hidden bg-coal pt-24 pb-32 md:pt-32 md:pb-44">
      {/* Círculo + plato */}
      <div data-circle className="relative mx-auto aspect-square w-[min(88vw,760px)] rounded-full bg-smoke">
        <div className="absolute inset-[11%]">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            data-plate
            src="/img/plate.webp"
            alt="Corte en láminas servido en plato"
            className="size-full object-contain drop-shadow-[0_45px_45px_rgba(0,0,0,0.75)]"
          />
        </div>
        <span className="label absolute top-[6%] left-1/2 -translate-x-1/2 text-muted">La casa</span>
      </div>

      {/* Nota manuscrita */}
      <div className="mx-auto mt-16 max-w-3xl px-6 text-center md:mt-20">
        <Handwrite text={about.note} className="text-[clamp(1.5rem,2.9vw,2.4rem)] text-cream/90" />
      </div>

      <Divider className="mx-auto mt-20 max-w-[1400px] px-6 md:mt-28" />

      {/* Bienvenidos */}
      <div className="mx-auto mt-20 flex max-w-4xl flex-col items-center px-6 text-center md:mt-28">
        <div data-hookah className="text-gold">
          <HookahLine className="w-28 md:w-36" />
        </div>
        <RevealLines lines={[about.title]} className="display mt-6 text-[clamp(4rem,11vw,9.5rem)] text-cream" />
        <p data-about-body className="mt-8 max-w-xl text-[15px] leading-relaxed text-cream/70 md:text-base">
          {about.body}
        </p>
        <div data-stats className="mt-16 grid w-full max-w-2xl grid-cols-3 divide-x divide-cream/15 border-y border-cream/15">
          {about.stats.map((s) => (
            <div key={s.label} data-stat className="py-7">
              <p className="display text-[clamp(2.2rem,4.5vw,3.6rem)] text-cream">{s.value}</p>
              <p className="label mt-2 text-muted">{s.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
