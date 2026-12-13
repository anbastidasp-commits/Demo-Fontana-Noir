"use client";

import { useEffect, useRef, useState } from "react";
import { gsap } from "@/lib/gsap";
import { reservation, waUrl } from "@/lib/content";
import { Arrow, RevealLines } from "./ui";

export default function Reservation() {
  const root = useRef<HTMLElement>(null);
  const [f, setF] = useState({ name: "", date: "", time: "20:00", guests: reservation.guests[0], occasion: reservation.occasions[0], note: "" });

  useEffect(() => {
    const el = root.current!;
    const ctx = gsap.context(() => {
      gsap.fromTo("[data-rs-fade]", { opacity: 0, y: 26 }, { opacity: 1, y: 0, duration: 1.2, stagger: 0.07, ease: "expo.out", scrollTrigger: { trigger: "[data-rs-form]", start: "top 85%" } });
      gsap.fromTo("[data-rs-bg]", { yPercent: -8 }, { yPercent: 8, ease: "none", scrollTrigger: { trigger: el, start: "top bottom", end: "bottom top", scrub: true } });
    }, el);
    return () => ctx.revert();
  }, []);

  const set = (k: keyof typeof f) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) =>
    setF((s) => ({ ...s, [k]: e.target.value }));

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const fecha = f.date ? new Date(`${f.date}T00:00`).toLocaleDateString("es-PE", { weekday: "long", day: "numeric", month: "long" }) : "por confirmar";
    const msg = [
      "¡Hola Fontana! Quisiera reservar una mesa:",
      `• Nombre: ${f.name || "—"}`,
      `• Fecha: ${fecha}`,
      `• Hora: ${f.time}`,
      `• Personas: ${f.guests}`,
      `• Ocasión: ${f.occasion}`,
      f.note ? `• Nota: ${f.note}` : "",
    ]
      .filter(Boolean)
      .join("\n");
    window.open(waUrl(msg), "_blank", "noopener,noreferrer");
  };

  return (
    <section id="reserva" ref={root} className="relative overflow-hidden bg-paper py-28 text-ink md:py-40">
      {/* Fondo: mantel con cubiertos, desaturado (Brass "Horarios") */}
      <div className="pointer-events-none absolute inset-0">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img data-rs-bg src="/img/interior-1.jpg" alt="" className="size-full scale-110 object-cover opacity-[0.12] grayscale" />
        <div className="absolute inset-0 bg-gradient-to-b from-paper via-paper/70 to-paper" />
      </div>

      <div className="relative mx-auto max-w-3xl px-6 text-center">
        <RevealLines lines={[reservation.title]} className="caps-title text-[clamp(2rem,3.6vw,3.1rem)]" />
        <p className="mx-auto mt-8 max-w-md text-[15px] leading-relaxed text-ink/70">{reservation.body}</p>
      </div>

      <form data-rs-form onSubmit={submit} className="relative mx-auto mt-16 grid max-w-3xl grid-cols-1 gap-x-10 gap-y-6 px-6 md:grid-cols-2">
        <label data-rs-fade className="block md:col-span-2">
          <span className="label text-ink/50">Nombre</span>
          <input className="field" placeholder="¿A nombre de quién?" value={f.name} onChange={set("name")} autoComplete="name" />
        </label>
        <label data-rs-fade className="block">
          <span className="label text-ink/50">Fecha</span>
          <input type="date" className="field" value={f.date} onChange={set("date")} />
        </label>
        <label data-rs-fade className="block">
          <span className="label text-ink/50">Hora</span>
          <input type="time" className="field" value={f.time} onChange={set("time")} />
        </label>
        <label data-rs-fade className="block">
          <span className="label text-ink/50">Personas</span>
          <select className="field" value={f.guests} onChange={set("guests")}>
            {reservation.guests.map((g) => (
              <option key={g}>{g}</option>
            ))}
          </select>
        </label>
        <label data-rs-fade className="block">
          <span className="label text-ink/50">Ocasión</span>
          <select className="field" value={f.occasion} onChange={set("occasion")}>
            {reservation.occasions.map((g) => (
              <option key={g}>{g}</option>
            ))}
          </select>
        </label>
        <label data-rs-fade className="block md:col-span-2">
          <span className="label text-ink/50">Nota (opcional)</span>
          <input className="field" placeholder="Alergias, decoración, mesa cerca de la barra…" value={f.note} onChange={set("note")} />
        </label>
        <div data-rs-fade className="mt-6 flex flex-col items-center gap-4 md:col-span-2">
          <button type="submit" className="btn-box btn-dark !h-13 !min-w-[16rem]">
            <span className="btn-txt flex items-center gap-2">
              Reservar mesa <Arrow />
            </span>
          </button>
          <p className="text-[12px] text-ink/50">Confirmamos tu reserva por WhatsApp.</p>
        </div>
      </form>
    </section>
  );
}
