"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";
import { FULL_PASS_TIERS } from "@/lib/data";
import { formatMxn, interpolate } from "@/lib/format";
import { useReveal, revealStyle } from "./useReveal";
import reveal from "./reveal.module.css";

type FaqEntry = { q: string; a: string };

const priceValues = {
  founderPrice: formatMxn(FULL_PASS_TIERS[0].priceMxn),
  presale1Price: formatMxn(FULL_PASS_TIERS[1].priceMxn),
  presale2Price: formatMxn(FULL_PASS_TIERS[2].priceMxn),
  presale3Price: formatMxn(FULL_PASS_TIERS[3].priceMxn),
};

export default function Faq() {
  const t = useTranslations("faq");
  const items = t.raw("items") as FaqEntry[];
  const { ref, revealed } = useReveal<HTMLElement>();
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <section
      ref={ref}
      className={reveal.reveal}
      style={{
        ...revealStyle(revealed),
        padding: "120px 24px 160px",
        background: "linear-gradient(180deg, oklch(72% 0.08 200), oklch(65% 0.09 200))",
      }}
    >
      <div style={{ textAlign: "center", marginBottom: 48 }}>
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
          {t("eyebrow")}
        </div>
        <h2
          style={{
            fontFamily: "var(--font-title)",
            fontWeight: 700,
            fontSize: "clamp(34px,5vw,56px)",
            letterSpacing: 1,
            margin: 0,
            color: "oklch(98% 0.005 90)",
          }}
        >
          {t("heading")}
        </h2>
      </div>
      <div style={{ maxWidth: 800, margin: "0 auto", display: "flex", flexDirection: "column", gap: 12 }}>
        {items.map((item, i) => {
          const open = openIndex === i;
          return (
            <div
              key={item.q}
              style={{
                background: "oklch(98% 0.005 90 / 0.05)",
                border: "1px solid oklch(98% 0.005 90 / 0.12)",
                borderRadius: 14,
                overflow: "hidden",
              }}
            >
              <div
                onClick={() => setOpenIndex(open ? null : i)}
                style={{
                  padding: "20px 24px",
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  cursor: "pointer",
                  fontWeight: 700,
                  fontSize: 16,
                }}
              >
                <span>{item.q}</span>
                <span style={{ fontSize: 20, color: "oklch(75% 0.17 25)" }}>{open ? "–" : "+"}</span>
              </div>
              {open && (
                <div style={{ padding: "0 24px 22px", fontSize: 14, lineHeight: 1.7, color: "oklch(85% 0.02 90)" }}>
                  {interpolate(item.a, priceValues)}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </section>
  );
}
