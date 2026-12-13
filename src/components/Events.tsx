"use client";

import { useEffect, useRef } from "react";
import { gsap } from "@/lib/gsap";
import { events, waUrl } from "@/lib/content";
import { BoxButton, RevealLines } from "./ui";

export default function Events() {
  const root = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = root.current!;
    const ctx = gsap.context(() => {
      gsap.fromTo("[data-ev-bg]", { yPercent: -12, scale: 1.15 }, { yPercent: 12, scale: 1.15, ease: "none", scrollTrigger: { trigger: "[data-ev-hero]", start: "top bottom", end: "bottom top", scrub: true } });
      gsap.fromTo("[data-ev-fade]", { opacity: 0, y: 30 }, { opacity: 1, y: 0, duration: 1.3, stagger: 0.12, ease: "expo.out", scrollTrigger: { trigger: "[data-ev-hero]", start: "top 60%" } });
      // Split de imágenes: se abren desde el centro
      gsap.fromTo("[data-split]", { clipPath: "inset(0 50% 0 50%)" }, { clipPath: "inset(0 0% 0 0%)", duration: 1.6, stagger: 0.15, ease: "expo.inOut", scrollTrigger: { trigger: "[data-splits]", start: "top 75%" } });
      gsap.fromTo("[data-split] img", { scale: 1.3 }, { scale: 1, duration: 2.2, stagger: 0.15, ease: "expo.out", scrollTrigger: { trigger: "[data-splits]", start: "top 75%" } });
      gsap.fromTo("[data-split-img]", { yPercent: -6 }, { yPercent: 6, ease: "none", scrollTrigger: { trigger: "[data-splits]", start: "top bottom", end: "bottom top", scrub: true } });
    }, el);
    return () => ctx.revert();
  }, []);

  return (
    <section id="eventos" ref={root} className="bg-ink">
      <div data-ev-hero className="relative overflow-hidden">
        <div className="absolute inset-0">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img data-ev-bg src="/img/interior-1.jpg" alt="" className="size-full object-cover brightness-[0.32] saturate-[0.8]" />
        </div>
        <div className="relative mx-auto grid min-h-[90svh] max-w-[1200px] grid-cols-1 items-start gap-10 px-6 py-32 md:grid-cols-2 md:gap-20 md:px-10 md:py-44">
          <RevealLines lines={[events.title]} className="caps-title text-[clamp(2rem,3.2vw,2.8rem)] text-cream" />
          <div>
            <p data-ev-fade className="text-[1.15rem] leading-[1.55] text-cream/90 md:text-[1.3rem]">
              {events.body}
            </p>
            <div data-ev-fade className="mt-10">
              <BoxButton variant="mauve" href={waUrl("¡Hola Fontana! Quisiera cotizar un evento privado.")} target="_blank">
                {events.cta}
              </BoxButton>
            </div>
          </div>
        </div>
      </div>

      {/* Split de imágenes (Brass) */}
      <div data-splits className="grid grid-cols-1 md:h-[92svh] md:grid-cols-[31%_5%_64%]">
        <div data-split className="relative h-[60svh] overflow-hidden md:h-full">
          <div data-split-img className="absolute -inset-y-[8%] inset-x-0">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/img/bar-bw.jpg" alt="Barra de Fontana" className="size-full object-cover brightness-[0.8]" />
          </div>
        </div>
        <div className="hidden bg-ink md:block" />
        <div data-split className="relative h-[70svh] overflow-hidden md:h-full">
          <div data-split-img className="absolute -inset-y-[8%] inset-x-0">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/img/grill-dark.jpg" alt="Parrilla encendida" className="size-full object-cover brightness-[0.7]" />
          </div>
          <div className="absolute inset-0 bg-gradient-to-t from-ink/80 via-transparent to-transparent" />
          <p className="absolute right-6 bottom-10 left-6 max-w-sm text-[1.2rem] md:left-auto leading-snug text-cream md:right-12 md:bottom-14 md:text-[1.45rem]">
            {events.quote}
          </p>
        </div>
      </div>
    </section>
  );
}
