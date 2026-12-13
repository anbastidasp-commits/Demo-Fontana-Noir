"use client";

import { useEffect, useRef, useState } from "react";
import { gsap, onReady, scrollToHash } from "@/lib/gsap";
import { nav, navImages, contact, waUrl } from "@/lib/content";
import { Divider } from "./ui";

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const top = useRef<HTMLDivElement>(null);
  const menu = useRef<HTMLDivElement>(null);
  const tl = useRef<gsap.core.Timeline | null>(null);
  const [img, setImg] = useState(navImages["#nosotros"]);

  /* Entrada del header superior (Brass) tras el preloader */
  useEffect(() => {
    const el = top.current!;
    gsap.set(el.querySelectorAll("[data-in]"), { opacity: 0, y: -12 });
    return onReady(() =>
      gsap.to(el.querySelectorAll("[data-in]"), { opacity: 1, y: 0, duration: 1, stagger: 0.05, ease: "expo.out", delay: 0.5 }),
    );
  }, []);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > window.innerHeight * 0.75);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  /* Menú pantalla completa (La Brisa) */
  useEffect(() => {
    const el = menu.current!;
    const t = gsap.timeline({ paused: true });
    t.set(el, { visibility: "visible" })
      .fromTo(el, { clipPath: "inset(0 0 100% 0)" }, { clipPath: "inset(0 0 0% 0)", duration: 0.9, ease: "expo.inOut" })
      .fromTo(el.querySelectorAll("[data-link]"), { yPercent: 110 }, { yPercent: 0, duration: 1, stagger: 0.06, ease: "expo.out" }, "-=0.35")
      .fromTo(el.querySelectorAll("[data-mfade]"), { opacity: 0, y: 16 }, { opacity: 1, y: 0, duration: 0.8, stagger: 0.05, ease: "power3.out" }, "-=0.8")
      .fromTo(el.querySelector("[data-mimg]"), { clipPath: "inset(100% 0 0 0)", scale: 1.2 }, { clipPath: "inset(0% 0 0 0)", scale: 1, duration: 1.2, ease: "expo.out" }, "-=1.1");
    tl.current = t;
    return () => {
      t.kill();
    };
  }, []);

  useEffect(() => {
    if (open) {
      window.__lenis?.stop();
      tl.current?.timeScale(1).play();
    } else {
      window.__lenis?.start();
      tl.current?.timeScale(1.6).reverse();
    }
  }, [open]);

  const go = (href: string) => {
    setOpen(false);
    setTimeout(() => scrollToHash(href), 450);
  };

  return (
    <>
      {/* ---------- Header superior (estado inicial, sobre el hero) ---------- */}
      <div
        ref={top}
        className="pointer-events-none fixed inset-x-0 top-0 z-50 flex items-start justify-between px-6 pt-6 transition-opacity duration-700 md:px-10 md:pt-8"
        style={{ opacity: scrolled || open ? 0 : 1 }}
      >
        <nav className={`hidden flex-col gap-[3px] md:flex ${scrolled ? "" : "pointer-events-auto"}`}>
          {nav.map((n) => (
            <a key={n.href} data-in href={n.href} className="link-line w-fit text-[11px] uppercase tracking-[0.14em] text-cream/90 hover:text-cream">
              {n.label}
            </a>
          ))}
        </nav>
        <button
          data-in
          onClick={() => setOpen(true)}
          className={`label text-cream md:hidden ${scrolled ? "" : "pointer-events-auto"}`}
          aria-label="Abrir menú"
        >
          Menú
        </button>
        <div className={`flex flex-col gap-2 ${scrolled ? "" : "pointer-events-auto"}`}>
          <a data-in href={waUrl("¡Hola Fontana! Quisiera información para un evento privado.")} target="_blank" rel="noopener noreferrer" className="btn-box btn-solid hidden !h-9 !min-w-[14rem]  md:inline-flex">
            <span className="btn-txt">Reservar evento privado</span>
          </a>
          <a data-in href="#reserva" className="btn-box btn-solid !h-9 !min-w-[9rem]  md:!min-w-[14rem]">
            <span className="btn-txt">Reservar mesa</span>
          </a>
        </div>
      </div>

      {/* ---------- Barra compacta (La Brisa) al hacer scroll ---------- */}
      <header
        className="fixed inset-x-0 top-0 z-50 bg-ink/80 backdrop-blur-md transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)]"
        style={{ transform: scrolled && !open ? "translateY(0)" : "translateY(-110%)" }}
      >
        <div className="flex h-16 items-center justify-between px-5 md:px-10">
          <button onClick={() => setOpen(true)} className="group flex items-center gap-3 text-cream" aria-label="Abrir menú">
            <span className="flex flex-col gap-[5px]">
              <span className="block h-px w-6 bg-current transition-all duration-500 group-hover:w-4" />
              <span className="block h-px w-4 bg-current transition-all duration-500 group-hover:w-6" />
            </span>
            <span className="label hidden md:inline">Menú</span>
          </button>
          <a href="#inicio" aria-label="Fontana — inicio" className="absolute left-1/2 -translate-x-1/2">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/img/logo-word.png" alt="Fontana" className="h-7 w-auto md:h-8" />
          </a>
          <a href="#reserva" className="btn-box btn-solid !h-9 !min-w-0 !px-4 ">
            <span className="btn-txt">Reservar</span>
          </a>
        </div>
        <Divider className="px-3" />
      </header>

      {/* ---------- Menú a pantalla completa ---------- */}
      <div ref={menu} className="invisible fixed inset-0 z-[120] bg-coal text-cream" style={{ clipPath: "inset(0 0 100% 0)" }}>
        <div className="flex h-16 items-center justify-between px-5 md:px-10">
          <button onClick={() => setOpen(false)} className="label flex items-center gap-3" aria-label="Cerrar menú">
            <span className="relative block size-5">
              <span className="absolute top-1/2 left-0 h-px w-5 rotate-45 bg-current" />
              <span className="absolute top-1/2 left-0 h-px w-5 -rotate-45 bg-current" />
            </span>
            Cerrar
          </button>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/img/logo-word.png" alt="" className="absolute left-1/2 h-7 -translate-x-1/2 md:h-8" />
          <a href={waUrl()} target="_blank" rel="noopener noreferrer" className="label link-line text-gold">
            WhatsApp
          </a>
        </div>
        <Divider className="px-3" />

        <div className="grid h-[calc(100%-4.1rem)] grid-cols-1 md:grid-cols-[1.1fr_1fr]">
          <nav className="flex flex-col justify-center px-6 md:px-16">
            <ul className="group/menu">
              {nav.map((n, i) => (
                <li key={n.href} className="overflow-hidden">
                  <a
                    data-link
                    href={n.href}
                    onClick={(e) => {
                      e.preventDefault();
                      go(n.href);
                    }}
                    onMouseEnter={() => setImg(navImages[n.href])}
                    className="display flex items-baseline gap-5 py-1 text-[clamp(3rem,8.5vw,7.5rem)] text-cream transition-[opacity,color] duration-500 group-hover/menu:opacity-35 hover:!opacity-100 hover:text-gold-hi"
                  >
                    <span className="label translate-y-[-0.6em] text-muted">0{i + 1}</span>
                    {n.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
          <div className="relative hidden overflow-hidden md:block">
            <div data-mimg className="absolute inset-0">
              {Object.values(navImages).map((src) => (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  key={src}
                  src={src}
                  alt=""
                  className="absolute inset-0 size-full object-cover transition-[opacity,transform] duration-[1200ms] ease-[cubic-bezier(0.16,1,0.3,1)]"
                  style={{ opacity: img === src ? 0.8 : 0, transform: img === src ? "scale(1)" : "scale(1.08)" }}
                />
              ))}
            </div>
            <div className="absolute inset-0 bg-gradient-to-t from-coal via-transparent to-coal/30" />
            <div className="absolute inset-x-10 bottom-10 grid grid-cols-2 gap-8 text-sm text-cream/80">
              <div data-mfade>
                <p className="label mb-2 text-muted">Visítanos</p>
                <p>{contact.address}</p>
                <p>{contact.district}</p>
              </div>
              <div data-mfade>
                <p className="label mb-2 text-muted">Reservas</p>
                <a href={contact.phoneTel} className="link-line">{contact.phoneLabel}</a>
                <br />
                <a href={`mailto:${contact.email}`} className="link-line">{contact.email}</a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
