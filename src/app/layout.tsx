import type { Metadata, Viewport } from "next";
import { Imbue, Geist, La_Belle_Aurore } from "next/font/google";
import "./globals.css";

const imbue = Imbue({
  subsets: ["latin", "latin-ext"],
  axes: ["opsz"],
  variable: "--font-imbue",
  display: "swap",
});

const geist = Geist({
  subsets: ["latin", "latin-ext"],
  variable: "--font-geist",
  display: "swap",
});

const aurore = La_Belle_Aurore({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-aurore",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Fontana | Lounge Bar & Grill — Huancayo",
  description:
    "Parrilla, coctelería de autor y música en vivo en El Tambo, Huancayo. Reserva tu mesa en Fontana Lounge Bar & Grill.",
};

export const viewport: Viewport = {
  themeColor: "#0b0a09",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es" className={`${imbue.variable} ${geist.variable} ${aurore.variable}`}>
      <body>{children}</body>
    </html>
  );
}
