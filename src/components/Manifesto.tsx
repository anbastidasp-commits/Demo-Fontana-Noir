"use client";

import { useEffect, useRef } from "react";
import { gsap } from "@/lib/gsap";
import { manifesto } from "@/lib/content";
import { BoxButton } from "./ui";

/**
 * "Del carbón a la llama" (Brass "From spark to flame"):
 * sección pineada; la brasa da paso a la llama con una ventana que se abre,
 * y el manifiesto aparece por líneas.
 */
export default function Manifesto() {
  const root = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = root.current!;
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        defaults: { ease: "none" },
        scrollTrigger: { trigger: el, start: "top top", end: "bottom bottom", scrub: 0.8 },
      });
      tl.fromTo("[data-m-a]", { scale: 1.35 }, { scale: 1.05, duration: 1 }, 0)
        .fromTo("[data-m-win]", { clipPath: "inset(32% 38% 32% 38%)" }, { clipPath: "inset(0% 0% 0% 0%)", duration: 0.55, ease: "power2.inOut" }, 0.08)
        .fromTo("[data-m-b]", { scale: 1.6 }, { scale: 1.1, duration: 0.7 }, 0.08)
        .fromTo("[data-m-shade]", { opacity: 0 }, { opacity: 1, duration: 0.3 }, 0.5)
        .fromTo("[data-m-line]", { yPercent: 115 }, { yPercent: 0, stagger: 0.06, duration: 0.2, ease: "power3.out" }, 0.55)
        .fromTo("[data-m-fade]", { opacity: 0, y: 30 }, { opacity: 1, y: 0, stagger: 0.05, duration: 0.15 }, 0.78)
        .fromTo("[data-m-tag]", { opacity: 1 }, { opacity: 0, duration: 0.1 }, 0.4)
        .to({}, { duration: 0.12 });
    }, el);
    return () => {
      ctx.revert();
    };
  }, []);

  return (
    <section id="nosotros" ref={root} className="relative h-[300vh] bg-ink">
      <div className="sticky top-0 h-[100svh] overflow-hidden">
        {/* Capa A: brasas */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img data-m-a src="/img/coals.jpg" alt="" className="absolute inset-0 size-full object-cover brightness-[0.55]" />
        {/* Capa B: llama, en una ventana que se abre */}
        <div data-m-win className="absolute inset-0 overflow-hidden" style={{ clipPath: "inset(32% 38% 32% 38%)" }}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img data-m-b src="/img/steak-fire.jpg" alt="Corte a la parrilla sobre las llamas" className="size-full object-cover" />
        </div>
        <div data-m-shade className="absolute inset-0 bg-ink/65 opacity-0" />

        <p data-m-tag className="label absolute top-1/2 left-1/2 -translate-x-1/2 translate-y-[calc(19vh+1.5rem)] whitespace-nowrap text-cream/70">
          Cocina al fuego · El Tambo
        </p>

        <div className="relative z-10 flex h-full flex-col items-center justify-center px-6 text-center">
          <h2 className="caps-title max-w-5xl text-[clamp(1.9rem,4vw,3.8rem)] text-cream">
            {manifesto.lines.map((l, i) => (
              <span key={i} className="line-mask">
                <span data-m-line>{l}</span>
              </span>
            ))}
          </h2>
          <p data-m-fade className="mt-8 max-w-xl text-[15px] leading-relaxed text-cream/80 md:text-base">
            {manifesto.body}
          </p>
          <div data-m-fade className="mt-10">
            <BoxButton href="#reserva" variant="mauve">
              {manifesto.cta}
            </BoxButton>
          </div>
        </div>
      </div>
    </section>
  );
}
