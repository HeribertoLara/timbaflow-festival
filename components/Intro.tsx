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
        ...revealStyle(revealed),
        maxWidth: 900,
        margin: "0 auto",
        padding: "140px 24px",
        textAlign: "center",
        background: "oklch(97% 0.015 95)",
        position: "relative",
        overflow: "hidden",
      }}
    >
      <div className="tf-orb tf-orb-1" />
      <div className="tf-orb tf-orb-2" />
      <div className="tf-orb tf-orb-3" />
      <div style={{ position: "relative", zIndex: 1 }}>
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
