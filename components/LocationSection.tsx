"use client";

import { THE_PALM_COORDS, THE_PALM_EMBED_SRC } from "@/lib/data";
import { useReveal, revealStyle } from "./useReveal";

const THE_PALM_MAPS_URL = `https://www.google.com/maps/search/?api=1&query=${THE_PALM_COORDS.lat}%2C${THE_PALM_COORDS.lng}`;

export default function LocationSection() {
  const { ref, revealed } = useReveal<HTMLElement>();

  return (
    <section
      id="ubicacion"
      ref={ref}
      style={{ ...revealStyle(revealed), padding: "120px 24px", background: "oklch(15% 0.03 250)" }}
    >
      <div
        style={{
          maxWidth: 1100,
          margin: "0 auto",
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit,minmax(280px,1fr))",
          gap: 48,
          alignItems: "center",
        }}
      >
        <div>
          <div
            style={{
              fontSize: 12,
              letterSpacing: 4,
              textTransform: "uppercase",
              fontWeight: 700,
              color: "oklch(75% 0.17 25)",
              marginBottom: 16,
            }}
          >
            Ubicación / Location
          </div>
          <h2
            style={{
              fontFamily: "var(--font-title)",
              fontWeight: 700,
              fontSize: "clamp(34px,5vw,56px)",
              letterSpacing: 1,
              margin: "0 0 20px",
              lineHeight: 1.05,
            }}
          >
            HOTEL SEDE
            <br />
            THE PALM
          </h2>
          <p style={{ fontSize: 16, lineHeight: 1.7, color: "oklch(88% 0.02 90)", marginBottom: 24 }}>
            Playa del Carmen, Quintana Roo, México.
            <br />
            <span style={{ opacity: 0.7, fontSize: "0.9em" }}>
              Beachfront host hotel, Playa del Carmen, Mexico.
            </span>
          </p>
          <a
            href={THE_PALM_MAPS_URL}
            target="_blank"
            rel="noopener"
            style={{
              display: "inline-block",
              border: "1.5px solid oklch(98% 0.005 90 / 0.4)",
              color: "oklch(98% 0.005 90)",
              textDecoration: "none",
              padding: "14px 30px",
              borderRadius: 100,
              fontWeight: 700,
              fontSize: 14,
              letterSpacing: 0.5,
            }}
          >
            VER EN EL MAPA / VIEW ON MAP
          </a>
        </div>
        <div style={{ aspectRatio: "4/3", borderRadius: 20, overflow: "hidden" }}>
          <iframe
            src={THE_PALM_EMBED_SRC}
            width="100%"
            height="100%"
            style={{ border: 0, display: "block" }}
            allowFullScreen
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            title="Mapa — The Palm at Playa"
          />
        </div>
      </div>
    </section>
  );
}
