"use client";

import { useEffect, useRef, useState } from "react";
import { gsap } from "@/lib/gsap";

/**
 * Preloader: el narguile del logo "se llena" de abajo hacia arriba,
 * aparece el wordmark y el telón sube (expo.inOut).
 */
export default function Preloader() {
  const root = useRef<HTMLDivElement>(null);
  const [done, setDone] = useState(false);

  useEffect(() => {
    const el = root.current!;
    const counter = el.querySelector<HTMLSpanElement>("[data-count]")!;
    const obj = { v: 0 };
    const fonts = document.fonts?.ready ?? Promise.resolve();

    const tl = gsap.timeline({ paused: true });
    tl.to(obj, {
      v: 100,
      duration: 2.1,
      ease: "power2.inOut",
      onUpdate: () => (counter.textContent = String(Math.round(obj.v)).padStart(3, "0")),
    })
      .fromTo("[data-mark]", { clipPath: "inset(100% 0 0 0)" }, { clipPath: "inset(0% 0 0 0)", duration: 1.6, ease: "power3.inOut" }, 0.1)
      .fromTo("[data-word]", { opacity: 0, y: 18, filter: "blur(8px)" }, { opacity: 1, y: 0, filter: "blur(0px)", duration: 1, ease: "power3.out" }, 1.1)
      .fromTo("[data-rule]", { scaleX: 0 }, { scaleX: 1, duration: 1.2, ease: "expo.inOut" }, 0.6)
      .to("[data-inner]", { opacity: 0, y: -30, duration: 0.6, ease: "power2.in" }, "+=0.25")
      .to(el, { yPercent: -100, duration: 1.1, ease: "expo.inOut" }, "-=0.2")
      .add(() => {
        window.__fontanaReady = true;
        window.dispatchEvent(new Event("fontana:ready"));
        window.__lenis?.start();
      }, "-=0.75")
      .add(() => setDone(true));

    fonts.then(() => tl.play());
    return () => {
      tl.kill();
    };
  }, []);

  if (done) return null;

  return (
    <div ref={root} className="fixed inset-0 z-[200] flex items-center justify-center bg-ink">
      <div data-inner className="flex flex-col items-center">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img data-mark src="/img/logo-mark.png" alt="" className="w-[120px] md:w-[150px]" style={{ clipPath: "inset(100% 0 0 0)" }} />
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img data-word src="/img/logo-word.png" alt="Fontana Lounge Bar & Grill" className="mt-5 w-[220px] opacity-0 md:w-[270px]" />
      </div>
      <div className="absolute inset-x-6 bottom-8 flex items-end justify-between md:inset-x-10">
        <span className="label text-muted">Huancayo — Perú</span>
        <span data-rule className="mx-6 mb-2 h-px flex-1 origin-left bg-ash" />
        <span className="display text-4xl text-cream tabular-nums md:text-5xl">
          <span data-count>000</span>
        </span>
      </div>
    </div>
  );
}
