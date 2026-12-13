"use client";

import { useEffect, useRef, useState } from "react";
import { gsap, onReady } from "@/lib/gsap";
import { useOpenStatus } from "@/lib/hours";
import { hero, contact, hours } from "@/lib/content";
import { Divider } from "./ui";

const SLIDE_MS = 6500;

export default function Hero() {
  const root = useRef<HTMLElement>(null);
  const [active, setActive] = useState(0);
  const [cardOpen, setCardOpen] = useState(false);
  const status = useOpenStatus();
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

  /* Autoplay del slideshow (Brass) */
  useEffect(() => {
    timer.current = setTimeout(() => setActive((a) => (a + 1) % hero.slides.length), SLIDE_MS);
    return () => {
      if (timer.current) clearTimeout(timer.current);
    };
  }, [active]);

  /* Entrada + parallax de salida */
  useEffect(() => {
    const el = root.current!;
    const ctx = gsap.context(() => {
      gsap.set("[data-h-mark]", { clipPath: "inset(100% 0 0 0)" });
      gsap.set("[data-h-word]", { opacity: 0, y: 24, filter: "blur(10px)" });
      gsap.set("[data-h-fade]", { opacity: 0, y: 20 });
      gsap.set("[data-h-media]", { scale: 1.18 });

      gsap.to("[data-h-media]", {
        yPercent: 18,
        ease: "none",
        scrollTrigger: { trigger: el, start: "top top", end: "bottom top", scrub: true },
      });
      gsap.to("[data-h-center]", {
        yPercent: -40,
        opacity: 0,
        ease: "none",
        scrollTrigger: { trigger: el, start: "top top", end: "70% top", scrub: true },
      });
    }, el);

    const off = onReady(() => {
      ctx.add(() => {
        const tl = gsap.timeline();
        tl.to("[data-h-media]", { scale: 1, duration: 2.4, ease: "expo.out" }, 0)
          .to("[data-h-mark]", { clipPath: "inset(0% 0 0 0)", duration: 1.6, ease: "expo.inOut" }, 0.15)
          .to("[data-h-word]", { opacity: 1, y: 0, filter: "blur(0px)", duration: 1.4, ease: "expo.out" }, 0.9)
          .to("[data-h-fade]", { opacity: 1, y: 0, duration: 1.2, stagger: 0.08, ease: "expo.out" }, 1.1);
      });
    });
    return () => {
      off();
      ctx.revert();
    };
  }, []);

  return (
    <section id="inicio" ref={root} className="relative h-[100svh] min-h-[620px] overflow-hidden bg-ink">
      {/* Slides */}
      <div data-h-media className="absolute inset-0">
        {hero.slides.map((s, i) => (
          <div
            key={s.src}
            className="absolute inset-0 transition-opacity duration-[1600ms] ease-in-out"
            style={{ opacity: i === active ? 1 : 0 }}
          >
            {s.kind === "video" ? (
              <video className="size-full object-cover" src={s.src} poster={s.poster} autoPlay muted loop playsInline preload="auto" />
            ) : (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src={s.src}
                alt=""
                className="size-full object-cover"
                style={{
                  transform: i === active ? "scale(1.08)" : "scale(1)",
                  transition: `transform ${SLIDE_MS + 1600}ms linear`,
                }}
              />
            )}
          </div>
        ))}
        <div className="absolute inset-0 bg-ink/45" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(11,10,9,0.55)_0%,rgba(11,10,9,0.35)_45%,rgba(11,10,9,0.85)_100%)]" />
        <div className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-ink to-transparent" />
      </div>

      {/* Logo centrado (Brass) */}
      <div data-h-center className="relative z-10 flex h-full flex-col items-center justify-center px-6 text-center">
        <h1 className="sr-only">Fontana Lounge Bar &amp; Grill — Huancayo</h1>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img data-h-mark src="/img/logo-mark.png" alt="" className="w-[clamp(84px,9vw,130px)]" />
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img data-h-word src="/img/logo-word.png" alt="Fontana Lounge Bar & Grill" className="mt-5 w-[clamp(240px,30vw,440px)]" />
        <p data-h-fade className="mt-8 max-w-sm text-[15px] leading-relaxed text-cream/75">
          {hero.intro}
        </p>
      </div>

      {/* Dots (Brass) */}
      <div data-h-fade className="absolute bottom-8 left-6 z-20 flex items-center gap-2.5 md:left-10">
        {hero.slides.map((_, i) => (
          <button
            key={i}
            onClick={() => setActive(i)}
            aria-label={`Imagen ${i + 1}`}
            className="grid size-4 place-items-center"
          >
            <span className={`block size-[9px] rounded-full border border-cream transition-colors duration-500 ${i === active ? "bg-cream" : "bg-transparent"}`} />
          </button>
        ))}
        <span className="label ml-3 hidden text-cream/60 tabular-nums md:inline">
          0{active + 1} / 0{hero.slides.length}
        </span>
      </div>

      {/* Tarjeta Horario & ubicación (La Brisa) */}
      <div data-h-fade className="absolute right-6 bottom-20 z-20 hidden w-[270px] md:right-10 md:block">
        <div className="bg-bone text-ink">
          <button onClick={() => setCardOpen((o) => !o)} className="flex w-full items-center justify-between px-4 py-3.5 text-left">
            <span className="text-[13px] font-medium text-gold-lo">Horario &amp; ubicación</span>
            <svg viewBox="0 0 24 24" className="size-4 text-gold-lo transition-transform duration-500" style={{ transform: cardOpen ? "rotate(180deg)" : "none" }} fill="none" stroke="currentColor" strokeWidth="1.4">
              <path d="M12 5v14M6 13l6 6 6-6" />
            </svg>
          </button>
          <Divider tone="light" className="px-3" />
          <div
            className="grid transition-[grid-template-rows] duration-700 ease-[cubic-bezier(0.16,1,0.3,1)]"
            style={{ gridTemplateRows: cardOpen ? "1fr" : "0fr" }}
          >
            <div className="overflow-hidden">
              <div className="space-y-2 px-4 pt-3 text-[13px] text-ink/75">
                {hours.groups.map((g) => (
                  <div key={g.label} className="flex justify-between">
                    <span>{g.label}</span>
                    <span className="tabular-nums">{g.open} – {g.close}</span>
                  </div>
                ))}
                <a href={contact.maps} target="_blank" rel="noopener noreferrer" className="link-line mt-1 block w-fit text-gold-lo">
                  {contact.address}, {contact.district}
                </a>
              </div>
            </div>
          </div>
          <div className="flex items-center gap-2.5 px-4 py-3.5 text-[13px]">
            <span className="relative flex size-2">
              {status?.open && <span className="absolute inline-flex size-full animate-ping rounded-full bg-emerald-600/60" />}
              <span className={`relative inline-flex size-2 rounded-full ${status?.open ? "bg-emerald-700" : "bg-ink/30"}`} />
            </span>
            <span>{status?.text ?? " "}</span>
          </div>
        </div>
      </div>

      <a data-h-fade href={contact.instagram} target="_blank" rel="noopener noreferrer" className="link-line absolute right-6 bottom-8 z-20 text-[11px] tracking-[0.22em] text-cream uppercase md:right-10">
        Instagram
      </a>

      {/* Indicador de scroll */}
      <div data-h-fade className="absolute bottom-8 left-1/2 z-20 hidden -translate-x-1/2 flex-col items-center gap-3 md:flex">
        <span className="label text-cream/60">Desliza</span>
        <span className="relative block h-10 w-px overflow-hidden bg-cream/20">
          <span className="absolute inset-x-0 top-0 block h-1/2 animate-[scrollcue_2s_ease-in-out_infinite] bg-cream" />
        </span>
      </div>
    </section>
  );
}
