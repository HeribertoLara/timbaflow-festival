"use client";

import { useTranslations } from "next-intl";
import { useReveal, revealStyle } from "./useReveal";

export default function Intro() {
  const t = useTranslations("intro");
  const { ref, revealed } = useReveal<HTMLElement>();

  return (
    <section
      ref={ref}
      style={{
        width: "100%",
        padding: "140px 24px",
        textAlign: "center",
        background: "linear-gradient(135deg, oklch(95% 0.02 90), oklch(90% 0.04 200), oklch(88% 0.06 195), oklch(92% 0.03 210), oklch(95% 0.02 90))",
        backgroundSize: "200% 200%",
        animation: "tf-flow-bg 8s ease infinite",
        position: "relative",
        overflow: "hidden",
      }}
    >
      <div style={{ ...revealStyle(revealed), position: "relative", zIndex: 1, maxWidth: 900, margin: "0 auto" }}>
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
        {t("eyebrow")}
      </div>
      <h2
        style={{
          fontFamily: "var(--font-title)",
          fontWeight: 700,
          fontSize: "clamp(34px,5vw,64px)",
          lineHeight: 1.05,
          letterSpacing: 1,
          margin: "0 0 24px",
          color: "oklch(20% 0.06 250)",
        }}
      >
        {t("heading1")}
        <br />
        {t("heading2")}
      </h2>
      <p
        style={{
          fontSize: "clamp(16px,2vw,19px)",
          lineHeight: 1.7,
          color: "oklch(20% 0.06 250)",
          fontWeight: 500,
        }}
      >
        {t("body")}
      </p>
      </div>
    </section>
  );
}
