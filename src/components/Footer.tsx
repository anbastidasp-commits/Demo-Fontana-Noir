"use client";

import { useEffect, useRef } from "react";
import { gsap } from "@/lib/gsap";
import { contact, footer, strip, waUrl } from "@/lib/content";
import { Divider, RevealLines } from "./ui";

export default function Footer() {
  const root = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = root.current!;
    const ctx = gsap.context(() => {
      gsap.fromTo("[data-strip]", { xPercent: 0 }, { xPercent: -18, ease: "none", scrollTrigger: { trigger: "[data-strip]", start: "top bottom", end: "bottom top", scrub: true } });
      gsap.fromTo("[data-strip-item]", { clipPath: "inset(100% 0 0 0)" }, { clipPath: "inset(0% 0 0 0)", duration: 1.3, stagger: 0.08, ease: "expo.out", scrollTrigger: { trigger: "[data-strip]", start: "top 85%" } });
      gsap.fromTo("[data-ct]", { opacity: 0, y: 24 }, { opacity: 1, y: 0, duration: 1.2, stagger: 0.1, ease: "expo.out", scrollTrigger: { trigger: "[data-contact]", start: "top 80%" } });
      gsap.fromTo("[data-ft-bg]", { yPercent: -15, scale: 1.1 }, { yPercent: 0, scale: 1, ease: "none", scrollTrigger: { trigger: "[data-ft]", start: "top bottom", end: "bottom bottom", scrub: true } });
    }, el);
    return () => ctx.revert();
  }, []);

  return (
    <footer id="contacto" ref={root} className="bg-ink text-cream">
      {/* Tira de imágenes (Brass) */}
      <div className="overflow-hidden pt-6">
        <div data-strip className="flex w-max gap-[5vw] pl-[2vw]">
          {[...strip, ...strip.slice(0, 3)].map((src, i) => (
            <div key={i} data-strip-item className="aspect-[4/5] w-[44vw] shrink-0 overflow-hidden sm:w-[24vw] md:w-[14vw]">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={src} alt="" className="size-full object-cover" />
            </div>
          ))}
        </div>
      </div>

      {/* Contacto */}
      <div data-contact className="mx-auto max-w-[1200px] px-6 pt-32 pb-28 md:px-10 md:pt-44 md:pb-36">
        <div className="flex flex-col items-center">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img data-ct src="/img/logo-mark.png" alt="" className="mb-5 w-10" />
          <RevealLines lines={["Contacto"]} className="caps-title text-[clamp(2rem,3.4vw,2.9rem)]" />
        </div>
        <div className="mt-16 grid grid-cols-1 items-center gap-10 text-center md:grid-cols-[1fr_1.4fr_1fr]">
          <a data-ct href={contact.phoneTel} className="link-line mx-auto w-fit text-[15px] text-cream/90">
            {contact.phoneLabel}
          </a>
          <a data-ct href={contact.maps} target="_blank" rel="noopener noreferrer" className="group block">
            <span className="block text-[clamp(1.1rem,1.7vw,1.45rem)] tracking-[0.12em] text-cream">{contact.address}, {contact.district}</span>
            <span className="mt-1 block text-[clamp(1.1rem,1.7vw,1.45rem)] tracking-[0.16em] text-cream uppercase transition-colors group-hover:text-gold-hi">{contact.city}</span>
          </a>
          <a data-ct href={`mailto:${contact.email}`} className="link-line mx-auto w-fit text-[15px] text-cream/90">
            {contact.email}
          </a>
        </div>
        <div data-ct className="mt-14 flex justify-center gap-8">
          <a href={contact.instagram} target="_blank" rel="noopener noreferrer" className="label link-line text-cream/70 hover:text-cream">Instagram</a>
          <a href={contact.facebook} target="_blank" rel="noopener noreferrer" className="label link-line text-cream/70 hover:text-cream">Facebook</a>
          <a href={waUrl()} target="_blank" rel="noopener noreferrer" className="label link-line text-cream/70 hover:text-cream">WhatsApp</a>
        </div>
      </div>

      {/* Fachada / despedida (Brass + La Brisa "À bientôt") */}
      <div data-ft className="relative h-[85svh] min-h-[520px] overflow-hidden">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img data-ft-bg src={footer.image} alt="" className="absolute inset-0 size-full object-cover brightness-[0.5]" />
        <div className="absolute inset-0 bg-gradient-to-b from-ink via-ink/20 to-ink/70" />
        <div className="relative flex h-full flex-col items-center justify-center px-6 text-center">
          <RevealLines lines={[footer.farewell]} className="display text-[clamp(2.8rem,7vw,6.4rem)]" />
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/img/logo-word.png" alt="Fontana Lounge Bar & Grill" className="mt-10 w-[200px] opacity-90" />
        </div>
        <div className="absolute inset-x-0 bottom-0 px-3">
          <Divider />
          <div className="flex flex-col items-center justify-between gap-2 px-6 py-6 text-[12px] text-cream/60 md:flex-row md:px-10">
            <span>© {new Date().getFullYear()} Fontana Lounge Bar &amp; Grill · Huancayo</span>
            <span>Parrilla · Coctelería de autor · Música en vivo</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
