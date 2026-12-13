"use client";

import { useEffect, useRef } from "react";
import { gsap } from "@/lib/gsap";
import { hours, contact } from "@/lib/content";
import { useOpenStatus } from "@/lib/hours";
import { Arrow, Divider, RevealLines } from "./ui";

export default function Hours() {
  const root = useRef<HTMLElement>(null);
  const status = useOpenStatus();

  useEffect(() => {
    const el = root.current!;
    const ctx = gsap.context(() => {
      const st = { trigger: "[data-card]", start: "top 78%" };
      gsap.fromTo("[data-card]", { opacity: 0, y: 60 }, { opacity: 1, y: 0, duration: 1.4, ease: "expo.out", scrollTrigger: st });
      gsap.fromTo("[data-col-line]", { scaleY: 0 }, { scaleY: 1, duration: 1.2, delay: 0.4, ease: "expo.inOut", scrollTrigger: st });
      // Horas: la apertura aparece y luego "se enciende" el cierre (La Brisa)
      gsap.fromTo("[data-t-open]", { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 1, stagger: 0.12, delay: 0.5, ease: "expo.out", scrollTrigger: st });
      gsap.fromTo("[data-t-close]", { opacity: 0.12 }, { opacity: 0.55, duration: 1.4, stagger: 0.12, delay: 1.1, ease: "power2.out", scrollTrigger: st });
      gsap.fromTo("[data-hr-fade]", { opacity: 0, y: 16 }, { opacity: 1, y: 0, duration: 1, stagger: 0.08, delay: 0.9, ease: "expo.out", scrollTrigger: st });
      gsap.fromTo("[data-hr-mark]", { yPercent: 10, opacity: 0 }, { yPercent: -10, opacity: 0.05, ease: "none", scrollTrigger: { trigger: el, start: "top bottom", end: "bottom top", scrub: true } });
    }, el);
    return () => ctx.revert();
  }, []);

  return (
    <section id="horarios" ref={root} className="relative overflow-hidden bg-espresso py-28 text-cream md:py-40">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img data-hr-mark src="/img/logo-mark-white.png" alt="" className="pointer-events-none absolute top-1/2 left-1/2 w-[min(90vw,900px)] -translate-x-1/2 -translate-y-1/2 opacity-[0.05]" />

      <div className="relative mx-auto max-w-3xl px-6 text-center">
        <p className="label mb-6 text-sand/80">Horarios</p>
        <RevealLines lines={[hours.title]} className="display text-[clamp(3.2rem,7.5vw,6.8rem)]" />
      </div>

      <div data-card className="relative mx-auto mt-16 max-w-[720px] border border-cream/15 px-6 py-10 md:mt-20 md:px-12">
        <div data-hr-fade className="flex items-center justify-center gap-3 text-[15px]">
          <svg viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth="1.2" aria-hidden>
            <circle cx="12" cy="12" r="9" />
            <path d="M12 7v5l3 2" />
          </svg>
          <span>{status?.text ?? " "}</span>
        </div>
        <Divider className="my-8" />
        <div className="grid grid-cols-1 gap-8 sm:grid-cols-3 sm:gap-0">
          {hours.groups.map((g, i) => (
            <div key={g.label} className="relative text-center">
              {i > 0 && <span data-col-line className="absolute top-0 left-0 hidden h-full w-px origin-top bg-cream/15 sm:block" />}
              <p data-hr-fade className="text-[11px] font-medium tracking-[0.16em] uppercase">{g.label}</p>
              <p className="display mt-4 text-[clamp(1.9rem,3.4vw,2.6rem)] tabular-nums">
                <span data-t-open className="inline-block text-sand">{g.open}</span>
                <span data-t-close className="text-sand"> – {g.close}</span>
              </p>
            </div>
          ))}
        </div>
        <a data-hr-fade href={contact.maps} target="_blank" rel="noopener noreferrer" className="link-line mx-auto mt-10 flex w-fit items-center gap-2 text-[14px] text-sand">
          <svg viewBox="0 0 24 24" className="size-4" fill="currentColor" aria-hidden>
            <path d="M12 2a7 7 0 0 0-7 7c0 5.2 7 13 7 13s7-7.8 7-13a7 7 0 0 0-7-7Zm0 9.5A2.5 2.5 0 1 1 12 6.5a2.5 2.5 0 0 1 0 5Z" />
          </svg>
          {contact.address}, {contact.district}
        </a>
        <div data-hr-fade className="mt-8 flex justify-center">
          <a href="#reserva" className="btn-box btn-solid !h-12 !min-w-[12rem] ">
            <span className="btn-txt flex items-center gap-2">
              Reservar mesa <Arrow />
            </span>
          </a>
        </div>
      </div>
    </section>
  );
}
