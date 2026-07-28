import type { Metadata } from "next";
import { Arvo, Manrope } from "next/font/google";
import "./globals.css";

const arvo = Arvo({
  subsets: ["latin"],
  weight: ["400", "700"],
  variable: "--font-title",
});

const manrope = Manrope({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-body",
});

export const metadata: Metadata = {
  title: "Timba Flow · Cuban Festival",
  description:
    "Cuatro días de timba, son y salsa cubana frente al mar en Playa del Carmen. 4–7 Dic 2026, Hotel Sede The Palm.",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="es" className={`${arvo.variable} ${manrope.variable}`}>
      <body>{children}</body>
    </html>
  );
}
