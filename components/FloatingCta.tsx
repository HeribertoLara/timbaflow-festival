import { TICKET_URL } from "@/lib/data";

export default function FloatingCta() {
  return (
    <a
      href={TICKET_URL}
      target="_blank"
      rel="noopener"
      style={{
        position: "fixed",
        right: "clamp(14px,3vw,32px)",
        bottom: "clamp(14px,3vw,32px)",
        zIndex: 60,
        background: "oklch(52% 0.19 25)",
        color: "white",
        textDecoration: "none",
        padding: "16px 26px",
        borderRadius: 100,
        fontWeight: 800,
        fontSize: 15,
        letterSpacing: 0.5,
        display: "flex",
        alignItems: "center",
        gap: 10,
        animation: "tf-pulse 2.4s infinite",
        boxShadow: "0 8px 24px oklch(20% 0.05 25 / 0.5)",
      }}
    >
      <span>🎟️</span>
      <span style={{ display: "flex", flexDirection: "column", lineHeight: 1.1 }}>
        <span>COMPRA TU BOLETO</span>
        <span style={{ fontSize: 10, fontWeight: 600, opacity: 0.85, letterSpacing: 1 }}>
          GET TICKETS NOW
        </span>
      </span>
    </a>
  );
}
