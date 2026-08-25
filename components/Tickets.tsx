"use client";

import { useEffect, useState } from "react";
import { useTranslations } from "next-intl";
import { FULL_PASS_TIERS, TICKET_URL, TICKETS_BG_IMG, getActiveFullPassTier, type FullPassTier } from "@/lib/data";
import { formatMxn } from "@/lib/format";
import { useReveal, revealStyle } from "./useReveal";
import reveal from "./reveal.module.css";
import styles from "./Tickets.module.css";

export default function Tickets() {
  const t = useTranslations("tickets");
  const { ref, revealed } = useReveal<HTMLElement>();
  const [activeTier, setActiveTier] = useState<FullPassTier | null>(null);

  useEffect(() => {
    setActiveTier(getActiveFullPassTier());
  }, []);

  const founderTier = FULL_PASS_TIERS.find((tier) => tier.id === "founder")!;
  const maxPrice = Math.max(...FULL_PASS_TIERS.map((tier) => tier.priceMxn));
  const savings = maxPrice - founderTier.priceMxn;
  const features = t.raw("features") as string[];
  const headingWords = t("heading").split(" ");

  return (
    <section
      id="boletos"
      ref={ref}
      className={`${styles.section} ${reveal.reveal}`}
      style={revealStyle(revealed)}
    >
      <div className={styles.contentWrap}>
        <div className={styles.grid}>
          <div className={styles.textCol}>
            <div className={styles.eyebrow}>{t("eyebrow")}</div>
            <h2 className={styles.heading}>
              {headingWords.map((word, i) => (
                <span
                  key={i}
                  className={`${styles.word} ${revealed ? styles.wordRevealed : ""}`}
                  style={{ "--tf-word-delay": `${i * 0.08}s` } as React.CSSProperties}
                >
                  {word}
                </span>
              ))}
            </h2>
            <div className={styles.subtext}>{t("subtext")}</div>

            <div className={styles.featureRow}>
              {features.map((f) => (
                <span key={f} className={styles.featureBadge}>
                  ✓ {f}
                </span>
              ))}
            </div>

            {activeTier ? (
              <div className={styles.tierCard}>
                <div className={styles.tierLabel}>{t(`tiers.${activeTier.id}.label`)}</div>
                <div className={styles.tierPrice}>{formatMxn(activeTier.priceMxn)}</div>
                {activeTier.id === "founder" && (
                  <div className={styles.tierNote}>{t("tiers.founder.note")}</div>
                )}
                <div className={styles.tierValidity}>{t(`tiers.${activeTier.id}.validity`)}</div>
                <a
                  href={TICKET_URL}
                  target="_blank"
                  rel="noopener"
                  className={`${styles.tierCta} tf-btn tf-btn-fill-aqua`}
                >
                  {t("buyButton")}
                </a>
              </div>
            ) : (
              <div className={styles.tierCardSkeleton} aria-hidden="true" />
            )}

            {activeTier?.id === "founder" && (
              <p className={styles.savingsNote}>{t("savingsNote", { amount: formatMxn(savings) })}</p>
            )}
          </div>

          <div className={styles.photoCol}>
            <div className={`${styles.photoFrame} ${revealed ? styles.photoFrameRevealed : ""}`}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={TICKETS_BG_IMG} alt="" className={styles.photoImg} />
              <div className={styles.ribbonClip}>
                <span className={styles.ribbon}>{t("ribbonLabel")}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
