import { useSyncExternalStore } from "react";
import { hours } from "./content";

type Group = { days: number[]; o: number; c: number; open: string; close: string };

/** Estado de apertura en hora de Lima (America/Lima). */
export function hoursStatus(groups: Group[]): { open: boolean; text: string } {
  const parts = new Intl.DateTimeFormat("en-US", {
    timeZone: "America/Lima",
    weekday: "short",
    hour: "numeric",
    minute: "numeric",
    hour12: false,
  }).formatToParts(new Date());
  const wd = parts.find((p) => p.type === "weekday")?.value ?? "Mon";
  const d = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].indexOf(wd);
  const h = (Number(parts.find((p) => p.type === "hour")?.value) % 24) + Number(parts.find((p) => p.type === "minute")?.value) / 60;

  const today = groups.find((g) => g.days.includes(d));
  const prev = groups.find((g) => g.days.includes((d + 6) % 7));

  if (prev && prev.c > 24 && h < prev.c - 24) return { open: true, text: `Abierto ahora · cierra ${prev.close}` };
  if (today && h >= today.o && h < Math.min(today.c, 24)) return { open: true, text: `Abierto ahora · cierra ${today.close}` };
  if (today && h < today.o) return { open: false, text: `Cerrado · abrimos hoy ${today.open}` };
  const next = groups.find((g) => g.days.includes((d + 1) % 7));
  return { open: false, text: `Cerrado · abrimos mañana ${next?.open ?? ""}` };
}

/* ---- Hook: estado "Abierto/Cerrado" sincronizado con un reloj externo ---- */
const subscribe = (cb: () => void) => {
  const id = setInterval(cb, 60_000);
  return () => clearInterval(id);
};
const getSnapshot = () => hoursStatus(hours.groups).text;
const getServerSnapshot = () => "";

export function useOpenStatus(): { open: boolean; text: string } | null {
  const text = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
  return text ? { open: text.startsWith("Abierto"), text } : null;
}
