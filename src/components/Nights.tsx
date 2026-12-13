"use client";

import { useEffect, useRef } from "react";
import { gsap } from "@/lib/gsap";
import { nights } from "@/lib/content";
import { RevealLines } from "./ui";

const TILT = [-4, 3, -2, 5, -3, 2, -5, 3];

/**
 * Carrusel infinito de fotos enmarcadas e inclinadas con leyenda manuscrita
 * (La Brisa). La velocidad reacciona al scroll y se puede arrastrar.
 */
export default function Nights() {
  const root = useRef<HTMLElement>(null);
  const track = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = root.current!;
    const tr = track.current!;
    let x = 0;
    let half = tr.scrollWidth / 2;
    let boost = 0;
    let dragging = false;
    let lastX = 0;
    let lastScroll = window.scrollY;
    const base = 0.55;

    const onResize = () => (half = tr.scrollWidth / 2);
    window.addEventListener("resize", onResize);

    const tick = () => {
      const sy = window.scrollY;
      const dv = sy - lastScroll;
      lastScroll = sy;
      boost += (Math.min(Math.abs(dv), 60) * 0.12 - boost) * 0.08;
      if (!dragging) x -= base + boost;
      if (x <= -half) x += half;
      if (x > 0) x -= half;
      gsap.set(tr, { x });
    };
    gsap.ticker.add(tick);

    const down = (e: PointerEvent) => {
      dragging = true;
      lastX = e.clientX;
      tr.setPointerCapture(e.pointerId);
    };
    const move = (e: PointerEvent) => {
      if (!dragging) return;
      x += e.clientX - lastX;
      lastX = e.clientX;
    };
    const up = () => (dragging = false);
    tr.addEventListener("pointerdown", down);
    tr.addEventListener("pointermove", move);
    tr.addEventListener("pointerup", up);
    tr.addEventListener("pointercancel", up);

    const ctx = gsap.context(() => {
      gsap.fromTo(
        "[data-frame]",
        { y: 120, opacity: 0, rotate: 0 },
        {
          y: 0,
          opacity: 1,
          rotate: (i) => TILT[i % TILT.length],
          duration: 1.4,
          stagger: 0.07,
          ease: "expo.out",
          scrollTrigger: { trigger: tr, start: "top 85%" },
        },
      );
      gsap.fromTo(
        "[data-cap]",
        { clipPath: "inset(0 100% 0 0)" },
        { clipPath: "inset(0 0% 0 0)", duration: 1.6, stagger: 0.08, delay: 0.5, ease: "power2.inOut", scrollTrigger: { trigger: tr, start: "top 85%" } },
      );
    }, el);

    return () => {
      gsap.ticker.remove(tick);
      window.removeEventListener("resize", onResize);
      tr.removeEventListener("pointerdown", down);
      tr.removeEventListener("pointermove", move);
      tr.removeEventListener("pointerup", up);
      tr.removeEventListener("pointercancel", up);
      ctx.revert();
    };
  }, []);

  const items = [...nights.items, ...nights.items];

  return (
    <section id="noches" ref={root} className="relative overflow-hidden bg-ink py-28 md:py-40">
      <div className="mx-auto max-w-5xl px-6 text-center">
        <p className="label mb-6 text-gold">{nights.eyebrow}</p>
        <RevealLines lines={["Fuego, música", "y coctelería"]} className="display text-[clamp(3.2rem,8vw,7.5rem)] text-cream" />
      </div>

      <div className="mt-20 cursor-grab select-none active:cursor-grabbing md:mt-28">
        <div ref={track} className="flex w-max touch-pan-y gap-10 px-5 py-10 will-change-transform md:gap-16">
          {items.map((it, i) => (
            <figure key={i} className="w-[64vw] shrink-0 sm:w-[300px] md:w-[330px]">
              <div data-frame className="bg-bone p-2.5 pb-3 shadow-[0_30px_60px_-25px_rgba(0,0,0,0.9)]" style={{ transform: `rotate(${TILT[i % TILT.length]}deg)` }}>
                <div className="aspect-[4/4.4] overflow-hidden">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={it.src} alt={it.caption} draggable={false} className="size-full object-cover" />
                </div>
              </div>
              <figcaption data-cap className="script mt-5 pl-3 text-[1.55rem] text-cream/85" style={{ transform: `rotate(${TILT[i % TILT.length] * 0.5}deg)` }}>
                {it.caption}
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
