import { TICKET_URL } from "@/lib/data";

export default function Footer() {
  return (
    <footer
      style={{
        padding: "56px 24px 100px",
        textAlign: "center",
        background: "oklch(12% 0.03 250)",
        borderTop: "1px solid oklch(98% 0.005 90 / 0.08)",
      }}
    >
      <div
        style={{
          fontFamily: "var(--font-title)",
          fontWeight: 700,
          fontSize: 24,
          letterSpacing: 3,
          marginBottom: 12,
        }}
      >
        TIMBA FLOW · CUBAN FESTIVAL
      </div>
      <div style={{ fontSize: 14, opacity: 0.7, marginBottom: 20 }}>
        @timbaflow_festival · Playa del Carmen, México
      </div>
      <a
        href={TICKET_URL}
        target="_blank"
        rel="noopener"
        style={{
          display: "inline-block",
          background: "oklch(52% 0.19 25)",
          color: "white",
          textDecoration: "none",
          padding: "14px 32px",
          borderRadius: 100,
          fontWeight: 800,
          fontSize: 14,
          letterSpacing: 0.5,
        }}
      >
        COMPRA TU BOLETO
      </a>
    </footer>
  );
}
