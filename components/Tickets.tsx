"use client";

import { TICKET_URL } from "@/lib/data";
import { useReveal, revealStyle } from "./useReveal";

const PLANS = [
  {
    name: "PASE GENERAL",
    nameSuffix: "/ GENERAL PASS",
    highlight: false,
    features: [
      "Acceso a shows en vivo / Live show access",
      "Acceso a la playa privada / Private beach access",
      "4 días de festival / 4 festival days",
    ],
  },
  {
    name: "PASE VIP",
    nameSuffix: "",
    highlight: true,
    features: [
      "Todo lo del Pase General / Everything in General Pass",
      "Acceso a workshops de baile / Dance workshop access",
      "Meet & greet con artistas / Artist meet & greet",
      "Zona VIP frente al escenario / VIP stage-front area",
    ],
  },
  {
    name: "PASE COMPLETO",
    nameSuffix: "/ FULL PASS",
    highlight: false,
    features: [
      "Todo lo del Pase VIP / Everything in VIP Pass",
      "Hospedaje en hotel sede / Host hotel stay",
      "Traslados incluidos / Transfers included",
    ],
  },
];

export default function Tickets() {
  const { ref, revealed } = useReveal<HTMLElement>();

  return (
    <section
      id="boletos"
      ref={ref}
      style={{ ...revealStyle(revealed), padding: "120px 24px", background: "oklch(15% 0.03 250)" }}
    >
      <div style={{ textAlign: "center", marginBottom: 56 }}>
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
          Boletos / Tickets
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
          ELIGE TU PASE
        </h2>
        <div style={{ fontSize: 14, opacity: 0.65, marginTop: 10 }}>Choose Your Pass</div>
      </div>
      <div
        style={{
          maxWidth: 1100,
          margin: "0 auto",
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit,minmax(260px,1fr))",
          gap: 28,
        }}
      >
        {PLANS.map((plan) =>
          plan.highlight ? (
            <div
              key={plan.name}
              style={{
                background: "linear-gradient(160deg, oklch(52% 0.19 25), oklch(40% 0.16 20))",
                borderRadius: 22,
                padding: "36px 30px",
                display: "flex",
                flexDirection: "column",
                transform: "scale(1.04)",
                boxShadow: "0 20px 50px oklch(20% 0.1 25 / 0.4)",
              }}
            >
              <div style={{ fontSize: 11, letterSpacing: 2, textTransform: "uppercase", fontWeight: 800, marginBottom: 8 }}>
                Más Popular / Most Popular
              </div>
              <div style={{ fontFamily: "var(--font-title)", fontWeight: 700, fontSize: 24, letterSpacing: 1 }}>
                {plan.name}
              </div>
              <div style={{ fontSize: 36, fontWeight: 800, margin: "16px 0" }}>$ —</div>
              <ul style={{ listStyle: "none", padding: 0, margin: "0 0 28px", fontSize: 14, lineHeight: 2 }}>
                {plan.features.map((f) => (
                  <li key={f}>{f}</li>
                ))}
              </ul>
              <a
                href={TICKET_URL}
                target="_blank"
                rel="noopener"
                style={{
                  marginTop: "auto",
                  textAlign: "center",
                  background: "white",
                  color: "oklch(40% 0.16 20)",
                  textDecoration: "none",
                  padding: 14,
                  borderRadius: 100,
                  fontWeight: 800,
                }}
              >
                COMPRAR / BUY
              </a>
            </div>
          ) : (
            <div
              key={plan.name}
              style={{
                background: "oklch(98% 0.005 90 / 0.05)",
                border: "1px solid oklch(98% 0.005 90 / 0.14)",
                borderRadius: 22,
                padding: "36px 30px",
                display: "flex",
                flexDirection: "column",
              }}
            >
              <div style={{ fontFamily: "var(--font-title)", fontWeight: 700, fontSize: 24, letterSpacing: 1 }}>
                {plan.name}{" "}
                {plan.nameSuffix && (
                  <span style={{ opacity: 0.6, fontSize: "0.6em", fontWeight: 600 }}>{plan.nameSuffix}</span>
                )}
              </div>
              <div style={{ fontSize: 36, fontWeight: 800, margin: "16px 0" }}>$ —</div>
              <ul
                style={{
                  listStyle: "none",
                  padding: 0,
                  margin: "0 0 28px",
                  fontSize: 14,
                  lineHeight: 2,
                  color: "oklch(85% 0.02 90)",
                }}
              >
                {plan.features.map((f) => (
                  <li key={f}>{f}</li>
                ))}
              </ul>
              <a
                href={TICKET_URL}
                target="_blank"
                rel="noopener"
                style={{
                  marginTop: "auto",
                  textAlign: "center",
                  background: "oklch(98% 0.005 90 / 0.1)",
                  border: "1px solid oklch(98% 0.005 90 / 0.3)",
                  color: "oklch(98% 0.005 90)",
                  textDecoration: "none",
                  padding: 14,
                  borderRadius: 100,
                  fontWeight: 700,
                }}
              >
                COMPRAR / BUY
              </a>
            </div>
          )
        )}
      </div>
      <p style={{ textAlign: "center", marginTop: 28, fontSize: 13, opacity: 0.55 }}>
        Precios por confirmar / Pricing to be announced
      </p>
    </section>
  );
}
