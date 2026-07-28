"use client";

import { useReveal, revealStyle } from "./useReveal";

export default function Intro() {
  const { ref, revealed } = useReveal<HTMLElement>();

  return (
    <section
      ref={ref}
      style={{
        ...revealStyle(revealed),
        maxWidth: 900,
        margin: "0 auto",
        padding: "140px 24px",
        textAlign: "center",
      }}
    >
      <div
        style={{
          fontSize: 12,
          letterSpacing: 4,
          textTransform: "uppercase",
          fontWeight: 700,
          color: "oklch(70% 0.13 220)",
          marginBottom: 20,
        }}
      >
        El Ritmo Cubano / The Cuban Rhythm
      </div>
      <h2
        style={{
          fontFamily: "var(--font-title)",
          fontWeight: 700,
          fontSize: "clamp(34px,5vw,64px)",
          lineHeight: 1.05,
          letterSpacing: 1,
          margin: "0 0 24px",
        }}
      >
        DE LA HABANA
        <br />A LA RIVIERA MAYA
      </h2>
      <p
        style={{
          fontSize: "clamp(16px,2vw,19px)",
          lineHeight: 1.7,
          color: "oklch(88% 0.02 90)",
          fontWeight: 500,
        }}
      >
        Timba Flow reúne a los máximos exponentes de la salsa y timba cubana en la
        arena de Playa del Carmen — clases de baile, shows en vivo y fiestas frente
        al mar, cuatro días seguidos.
      </p>
      <p
        style={{
          fontSize: "clamp(14px,1.6vw,16px)",
          lineHeight: 1.6,
          color: "oklch(70% 0.02 90)",
          marginTop: 10,
        }}
      >
        Timba Flow brings Cuba&apos;s finest salsa and timba artists to the sands of
        Playa del Carmen — dance workshops, live shows and beachfront parties, four
        days straight.
      </p>
    </section>
  );
}
