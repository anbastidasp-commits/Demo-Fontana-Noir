"use client";

import { useEffect, useRef } from "react";
import { gsap, ScrollTrigger, onReady } from "@/lib/gsap";

/* ---------------- Divisor La Brisa: línea · rombo · línea --------- */
export function Divider({ className = "", tone = "dark" }: { className?: string; tone?: "dark" | "light" }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current!;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        el.querySelectorAll("[data-l]"),
        { scaleX: 0 },
        { scaleX: 1, duration: 1.6, ease: "expo.out", scrollTrigger: { trigger: el, start: "top 92%" } },
      );
      gsap.fromTo(
        el.querySelector("[data-d]"),
        { scale: 0, rotate: 0 },
        { scale: 1, rotate: 45, duration: 1, ease: "back.out(2)", scrollTrigger: { trigger: el, start: "top 92%" } },
      );
    }, el);
    return () => ctx.revert();
  }, []);
  const c = tone === "dark" ? "bg-cream/20" : "bg-ink/20";
  const b = tone === "dark" ? "border-cream/40" : "border-ink/40";
  return (
    <div ref={ref} className={`flex items-center gap-3 ${className}`} aria-hidden>
      <span data-l className={`h-px flex-1 origin-right ${c}`} />
      <span data-d className={`size-[7px] rotate-45 border ${b}`} />
      <span data-l className={`h-px flex-1 origin-left ${c}`} />
    </div>
  );
}

/* --------- Titular que se revela por líneas (máscara + yPercent) ----- */
export function RevealLines({
  lines,
  as: Tag = "h2",
  className = "",
  delay = 0,
  start = "top 85%",
  waitReady = false,
}: {
  lines: React.ReactNode[];
  as?: "h1" | "h2" | "h3" | "p" | "div";
  className?: string;
  delay?: number;
  start?: string;
  waitReady?: boolean;
}) {
  const ref = useRef<HTMLHeadingElement>(null);
  useEffect(() => {
    const el = ref.current!;
    const spans = el.querySelectorAll("[data-line]");
    gsap.set(spans, { yPercent: 115, rotate: 2 });
    let ctx: gsap.Context | undefined;
    const run = () => {
      ctx = gsap.context(() => {
        gsap.to(spans, {
          yPercent: 0,
          rotate: 0,
          duration: 1.3,
          ease: "expo.out",
          stagger: 0.09,
          delay,
          scrollTrigger: waitReady ? undefined : { trigger: el, start },
        });
      }, el);
    };
    const off = waitReady ? onReady(run) : (run(), () => {});
    return () => {
      off();
      ctx?.revert();
    };
  }, [delay, start, waitReady]);
  return (
    <Tag ref={ref} className={className}>
      {lines.map((l, i) => (
        <span key={i} className="line-mask">
          <span data-line style={{ transformOrigin: "0 100%" }}>
            {l}
          </span>
        </span>
      ))}
    </Tag>
  );
}

/* ----------- Fade-up genérico para hijos con [data-fade] ------------- */
export function useFadeUp<T extends HTMLElement>(selector = "[data-fade]", opts: { start?: string; stagger?: number } = {}) {
  const ref = useRef<T>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const ctx = gsap.context(() => {
      ScrollTrigger.batch(el.querySelectorAll(selector), {
        start: opts.start ?? "top 88%",
        once: true,
        onEnter: (els) =>
          gsap.fromTo(
            els,
            { opacity: 0, y: 36, filter: "blur(6px)" },
            { opacity: 1, y: 0, filter: "blur(0px)", duration: 1.2, ease: "expo.out", stagger: opts.stagger ?? 0.1 },
          ),
      });
      gsap.set(el.querySelectorAll(selector), { opacity: 0 });
    }, el);
    return () => ctx.revert();
  }, [selector, opts.start, opts.stagger]);
  return ref;
}

/* ------------------- Texto manuscrito que "se escribe" -------------- */
export function Handwrite({ text, className = "" }: { text: string; className?: string }) {
  const ref = useRef<HTMLParagraphElement>(null);
  useEffect(() => {
    const el = ref.current!;
    const words = el.querySelectorAll("[data-w]");
    const ctx = gsap.context(() => {
      gsap.fromTo(
        words,
        { opacity: 0, clipPath: "inset(0 100% 0 0)", filter: "blur(3px)" },
        {
          opacity: 1,
          clipPath: "inset(0 0% 0 0)",
          filter: "blur(0px)",
          ease: "none",
          stagger: 0.12,
          duration: 0.45,
          scrollTrigger: { trigger: el, start: "top 80%", end: "bottom 45%", scrub: 0.6 },
        },
      );
    }, el);
    return () => ctx.revert();
  }, []);
  return (
    <p ref={ref} className={`script ${className}`}>
      {text.split(" ").map((w, i) => (
        <span key={i} data-w className="inline-block pr-[0.32em]">
          {w}
        </span>
      ))}
    </p>
  );
}

/* --------------------------- Botón rectangular ---------------------- */
export function BoxButton({
  children,
  href,
  variant = "solid",
  className = "",
  onClick,
  target,
}: {
  children: React.ReactNode;
  href?: string;
  variant?: "solid" | "mauve" | "ghost" | "dark";
  className?: string;
  onClick?: () => void;
  target?: string;
}) {
  const cls = `btn-box btn-${variant} ${className}`;
  if (href)
    return (
      <a href={href} className={cls} onClick={onClick} target={target} rel={target ? "noopener noreferrer" : undefined}>
        <span className="btn-txt">{children}</span>
      </a>
    );
  return (
    <button type="button" className={cls} onClick={onClick}>
      <span className="btn-txt">{children}</span>
    </button>
  );
}

export function Arrow({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={`size-4 ${className}`} fill="none" stroke="currentColor" strokeWidth="1.3" aria-hidden>
      <path d="M4 12h15M13 6l6 6-6 6" />
    </svg>
  );
}
