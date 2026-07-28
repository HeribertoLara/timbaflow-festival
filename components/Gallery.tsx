"use client";

import ImagePlaceholder from "./ImagePlaceholder";
import { useReveal, revealStyle } from "./useReveal";

const SLOTS: { id: string; label: string; style?: React.CSSProperties }[] = [
  { id: "gal-1", label: "Foto/Video del festival", style: { gridColumn: "span 2", gridRow: "span 2" } },
  { id: "gal-2", label: "Baile en la playa" },
  { id: "gal-3", label: "Show en vivo" },
  { id: "gal-4", label: "Workshop" },
  { id: "gal-5", label: "Ambiente nocturno" },
  { id: "gal-6", label: "Foto grupal / Aftermovie", style: { gridColumn: "span 2" } },
];

export default function Gallery() {
  const { ref, revealed } = useReveal<HTMLElement>();

  return (
    <section
      ref={ref}
      style={{
        ...revealStyle(revealed),
        padding: "120px 24px",
        background: "linear-gradient(180deg, oklch(15% 0.03 250), oklch(22% 0.06 240))",
      }}
    >
      <div style={{ textAlign: "center", marginBottom: 56 }}>
        <div
          style={{
            fontSize: 12,
            letterSpacing: 4,
            textTransform: "uppercase",
            fontWeight: 700,
            color: "oklch(70% 0.13 220)",
            marginBottom: 16,
          }}
        >
          Galería / Gallery
        </div>
        <h2
          style={{
            fontFamily: "var(--font-title)",
            fontWeight: 700,
            fontSize: "clamp(36px,6vw,64px)",
            letterSpacing: 1,
            margin: 0,
          }}
        >
          EDICIONES ANTERIORES
        </h2>
        <div style={{ fontSize: 14, opacity: 0.65, marginTop: 10 }}>Past Editions</div>
      </div>
      <div
        style={{
          maxWidth: 1200,
          margin: "0 auto",
          display: "grid",
          gridTemplateColumns: "repeat(4,1fr)",
          gridAutoRows: 180,
          gap: 14,
        }}
      >
        {SLOTS.map((slot) => (
          <div key={slot.id} style={slot.style}>
            <ImagePlaceholder label={slot.label} />
          </div>
        ))}
      </div>
    </section>
  );
}
