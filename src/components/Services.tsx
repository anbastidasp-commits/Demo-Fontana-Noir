"use client";

import { useEffect, useRef } from "react";
import { gsap } from "@/lib/gsap";
import { services, waUrl } from "@/lib/content";

export default function Services() {
  const root = useRef<HTMLElement>(null);
  useEffect(() => {
    const el = root.current!;
    const ctx = gsap.context(() => {
      const st = { trigger: el, start: "top 75%" };
      gsap.fromTo("[data-sv-line]", { scaleY: 0 }, { scaleY: 1, duration: 1.6, ease: "expo.inOut", scrollTrigger: st });
      gsap.fromTo("[data-sv-top]", { scaleX: 0 }, { scaleX: 1, duration: 1.6, ease: "expo.inOut", scrollTrigger: st });
      gsap.fromTo("[data-sv-item] > *", { opacity: 0, y: 28, filter: "blur(6px)" }, { opacity: 1, y: 0, filter: "blur(0px)", duration: 1.2, stagger: 0.07, delay: 0.3, ease: "expo.out", scrollTrigger: st });
    }, el);
    return () => ctx.revert();
  }, []);

  const resolve = (h: string) =>
    h === "wa:evento"
      ? waUrl("¡Hola Fontana! Quisiera cotizar una celebración.")
      : h === "wa:hola"
        ? waUrl("¡Hola Fontana! Tengo una consulta.")
        : h;

  return (
    <section ref={root} className="relative bg-bone text-ink">
      <span data-sv-top className="absolute inset-x-0 top-0 h-px origin-left bg-ink/15" />
      <div className="grid grid-cols-1 md:grid-cols-3">
        {services.map((s, i) => (
          <div key={s.title} className="relative">
            {i > 0 && <span data-sv-line className="absolute top-0 left-0 hidden h-full w-px origin-top bg-ink/15 md:block" />}
            {i > 0 && <span className="absolute inset-x-6 top-0 h-px bg-ink/15 md:hidden" />}
            <div data-sv-item className="flex flex-col items-center px-8 py-20 text-center md:py-28">
              <p className="label text-ink/40">0{i + 1}</p>
              <h3 className="display mt-5 text-[clamp(2.4rem,3.4vw,3.2rem)]">{s.title}</h3>
              <p className="mt-4 max-w-[17rem] text-[14px] leading-relaxed text-ink/60">{s.body}</p>
              <a
                href={resolve(s.href)}
                target={s.href.startsWith("wa:") ? "_blank" : undefined}
                rel={s.href.startsWith("wa:") ? "noopener noreferrer" : undefined}
                className="btn-box btn-dark mt-10 !h-11 !min-w-[11rem] "
              >
                <span className="btn-txt">{s.cta}</span>
              </a>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
