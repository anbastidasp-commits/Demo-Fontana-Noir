"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { gsap } from "@/lib/gsap";
import { carta, type Category, type Dish } from "@/lib/content";
import { BoxButton, Divider, RevealLines } from "./ui";

function DishCard({ d }: { d: Dish }) {
  return (
    <figure className="group">
      <div data-dish className="relative aspect-[3/4] overflow-hidden bg-paper">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={d.image} alt={d.name} className="size-full object-cover transition-transform duration-[1400ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.07]" />
        <figcaption className="absolute inset-x-0 bottom-0 translate-y-full bg-ink/85 p-4 text-[13px] leading-snug text-cream/85 backdrop-blur-sm transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-y-0">
          {d.desc}
        </figcaption>
      </div>
      <div data-dish-meta className="mt-4 flex items-baseline justify-between gap-4">
        <p className="caps-title text-[17px] text-ink">{d.name}</p>
        <p className="shrink-0 text-[13px] text-ink/60 tabular-nums">{d.price}</p>
      </div>
    </figure>
  );
}

function Ticket({ open, onClose, tab, setTab }: { open: boolean; onClose: () => void; tab: string; setTab: (t: string) => void }) {
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = root.current!;
    if (open) {
      window.__lenis?.stop();
      gsap.set(el, { visibility: "visible" });
      gsap.fromTo(el.querySelector("[data-bg]"), { opacity: 0 }, { opacity: 1, duration: 0.6 });
      gsap.fromTo(
        el.querySelector("[data-ticket]"),
        { yPercent: 120, rotate: 8 },
        { yPercent: 0, rotate: -2, duration: 1.2, ease: "expo.out" },
      );
    } else {
      window.__lenis?.start();
      gsap.to(el.querySelector("[data-ticket]"), { yPercent: 120, rotate: 6, duration: 0.7, ease: "expo.in" });
      gsap.to(el.querySelector("[data-bg]"), { opacity: 0, duration: 0.6, delay: 0.2, onComplete: () => gsap.set(el, { visibility: "hidden" }) });
    }
  }, [open]);

  useEffect(() => {
    const k = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", k);
    return () => window.removeEventListener("keydown", k);
  }, [onClose]);

  const cat = carta.categories.find((c) => c.id === tab)!;

  return (
    <div ref={root} className="invisible fixed inset-0 z-[130] flex items-center justify-center p-4" role="dialog" aria-modal="true" aria-label="Carta">
      <div data-bg className="absolute inset-0 bg-ink/75 backdrop-blur-sm" onClick={onClose} />
      <div data-ticket className="ticket relative max-h-[88svh] w-full max-w-[560px] overflow-y-auto px-7 py-12 text-ink md:px-12" data-lenis-prevent>
        <button onClick={onClose} className="label absolute top-6 right-6 text-ink/60 hover:text-ink" aria-label="Cerrar carta">
          Cerrar ✕
        </button>
        <div className="border border-ink/15 px-5 pt-8 pb-6 md:px-8">
          <div className="flex flex-col items-center text-center">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/img/logo-mark.png" alt="" className="w-12" />
            <p className="display mt-3 text-6xl">Nuestra carta</p>
          </div>
          <Divider tone="light" className="my-6" />
          <div className="flex flex-wrap justify-center gap-x-5 gap-y-2">
            {carta.categories.map((c) => (
              <button
                key={c.id}
                onClick={() => setTab(c.id)}
                className={`border-b pb-0.5 text-[13px] transition-colors ${tab === c.id ? "border-gold-lo text-gold-lo" : "border-transparent text-ink/50 hover:text-ink"}`}
              >
                {c.label}
              </button>
            ))}
          </div>
          <ul key={tab} className="mt-8 space-y-4">
            {[...cat.dishes.map((d) => ({ name: d.name, price: d.price, desc: d.desc })), ...cat.more.map((m) => ({ ...m, desc: "" }))].map((d, i) => (
              <li key={d.name} className="animate-[ticketIn_0.7s_cubic-bezier(0.16,1,0.3,1)_both]" style={{ animationDelay: `${i * 45}ms` }}>
                <div className="flex items-baseline gap-3">
                  <span className="display text-[1.45rem] leading-none">{d.name}</span>
                  <span className="mb-1 flex-1 border-b border-dotted border-ink/30" />
                  <span className="text-[13px] tabular-nums text-ink/70">{d.price}</span>
                </div>
                {d.desc && <p className="mt-1 text-[12.5px] leading-snug text-ink/55">{d.desc}</p>}
              </li>
            ))}
          </ul>
          <p className="mt-8 text-center text-[11px] text-ink/45">{carta.legal}</p>
        </div>
        <p className="script mt-5 text-center text-2xl text-ink/70">Parrilla · Coctelería · Música</p>
      </div>
    </div>
  );
}

export default function Carta() {
  const root = useRef<HTMLElement>(null);
  const grid = useRef<HTMLDivElement>(null);
  const [cat, setCat] = useState<Category>(carta.categories[0]);
  const [ticket, setTicket] = useState(false);
  const [ticketTab, setTicketTab] = useState(carta.categories[0].id);
  const busy = useRef(false);
  const closeTicket = useCallback(() => setTicket(false), []);

  /* Parallax escalonado de columnas (Brass) */
  useEffect(() => {
    const el = root.current!;
    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();
      mm.add("(min-width: 768px)", () => {
        gsap.fromTo("[data-col='0']", { yPercent: 6 }, { yPercent: -8, ease: "none", scrollTrigger: { trigger: grid.current, start: "top bottom", end: "bottom top", scrub: true } });
        gsap.fromTo("[data-col='1']", { yPercent: -4 }, { yPercent: 8, ease: "none", scrollTrigger: { trigger: grid.current, start: "top bottom", end: "bottom top", scrub: true } });
        gsap.fromTo("[data-col='2']", { yPercent: 12 }, { yPercent: -12, ease: "none", scrollTrigger: { trigger: grid.current, start: "top bottom", end: "bottom top", scrub: true } });
      });
      gsap.fromTo("[data-tabs]", { scaleX: 0 }, { scaleX: 1, duration: 1.4, ease: "expo.inOut", scrollTrigger: { trigger: "[data-tabs]", start: "top 90%" } });
      gsap.fromTo("[data-tab]", { opacity: 0, y: 10 }, { opacity: 1, y: 0, duration: 0.8, stagger: 0.08, delay: 0.6, ease: "power3.out", scrollTrigger: { trigger: "[data-tabs]", start: "top 90%" } });
      ScrollTriggerBatch(el);
    }, el);
    return () => ctx.revert();
  }, []);

  const switchTo = (c: Category) => {
    if (c.id === cat.id || busy.current) return;
    busy.current = true;
    const g = grid.current!;
    gsap.to(g.querySelectorAll("[data-dish]"), {
      clipPath: "inset(0% 0% 100% 0%)",
      duration: 0.55,
      stagger: 0.04,
      ease: "power3.in",
    });
    gsap.to(g.querySelectorAll("[data-dish-meta]"), {
      opacity: 0,
      duration: 0.3,
      onComplete: () => {
        setCat(c);
        requestAnimationFrame(() => {
          gsap.fromTo(
            g.querySelectorAll("[data-dish]"),
            { clipPath: "inset(100% 0% 0% 0%)" },
            { clipPath: "inset(0% 0% 0% 0%)", duration: 1.1, stagger: 0.07, ease: "expo.out", onComplete: () => (busy.current = false) },
          );
          gsap.fromTo(g.querySelectorAll("[data-dish] img"), { scale: 1.25 }, { scale: 1, duration: 1.4, ease: "expo.out", clearProps: "scale" });
          gsap.fromTo(g.querySelectorAll("[data-dish-meta]"), { opacity: 0, y: 10 }, { opacity: 1, y: 0, duration: 0.8, stagger: 0.06, delay: 0.3 });
        });
      },
    });
  };

  const d = cat.dishes;
  const cols: (Dish | "cta")[][] = [
    [d[0], d[3]],
    [d[1], "cta", d[4]],
    [d[2], d[5]],
  ];

  return (
    <section id="carta" ref={root} className="relative bg-bone pt-24 pb-36 text-ink md:pt-32 md:pb-48">
      <div className="px-6 text-center">
        <p className="label mb-5 text-ink/50">Parrilla · Pizzas · Coctelería</p>
        <RevealLines lines={[carta.title]} className="caps-title text-[clamp(1.9rem,3.4vw,3rem)]" />
      </div>

      {/* Barra de pestañas (Brass) */}
      <div data-tabs className="mx-2 mt-14 flex h-11 items-stretch justify-start overflow-x-auto bg-mauve [scrollbar-width:none] md:mx-3 md:justify-center">
        {carta.categories.map((c) => (
          <button
            key={c.id}
            data-tab
            onClick={() => switchTo(c)}
            className={`relative shrink-0 px-4 text-[12px] whitespace-nowrap tracking-[0.14em] uppercase transition-colors duration-500 md:px-10 md:text-[13px] ${
              c.id === cat.id ? "text-white" : "text-white/55 hover:text-white/85"
            }`}
          >
            {c.label}
            <span
              className="absolute inset-x-4 bottom-2 h-px origin-center bg-white transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] md:inset-x-10"
              style={{ transform: c.id === cat.id ? "scaleX(1)" : "scaleX(0)" }}
            />
          </button>
        ))}
      </div>

      {/* Grilla escalonada */}
      <div ref={grid} className="mx-auto mt-24 grid max-w-[1200px] grid-cols-2 gap-x-6 gap-y-14 px-6 md:mt-32 md:grid-cols-3 md:gap-x-[9vw] md:px-10">
        {cols.map((col, ci) => (
          <div key={ci} data-col={ci} className="contents md:flex md:flex-col md:gap-28">
            {col.map((item, ii) =>
              item === "cta" ? (
                <div key="cta" className="col-span-2 flex flex-col items-center justify-center gap-4 py-4 md:col-span-1 md:py-0">
                  <BoxButton variant="mauve" onClick={() => {
                    setTicketTab(cat.id);
                    setTicket(true);
                  }}>
                    Ver carta completa
                  </BoxButton>
                  <p className="script text-xl text-ink/60">y la carta de vinos</p>
                </div>
              ) : (
                <div key={`${cat.id}-${ii}`} data-reveal>
                  <DishCard d={item} />
                </div>
              ),
            )}
          </div>
        ))}
      </div>

      <Ticket open={ticket} onClose={closeTicket} tab={ticketTab} setTab={setTicketTab} />
    </section>
  );
}

/* Revelado inicial de tarjetas al entrar */
function ScrollTriggerBatch(el: HTMLElement) {
  const items = el.querySelectorAll("[data-reveal]");
  items.forEach((it) => {
    const box = it.querySelector("[data-dish]");
    gsap.fromTo(
      box,
      { clipPath: "inset(100% 0% 0% 0%)" },
      { clipPath: "inset(0% 0% 0% 0%)", duration: 1.4, ease: "expo.out", scrollTrigger: { trigger: it, start: "top 92%" } },
    );
  });
}
