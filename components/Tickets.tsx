"use client";

import { useEffect, useRef } from "react";
import { useTranslations } from "next-intl";
import { FULL_PASS_TIERS, TICKET_URL, TICKETS_BG_IMG } from "@/lib/data";
import { formatMxn } from "@/lib/format";
import { useReveal, revealStyle } from "./useReveal";
import reveal from "./reveal.module.css";
import styles from "./Tickets.module.css";

const CAROUSEL_ORDER = ["presale1", "founder", "presale2", "presale3"] as const;

export default function Tickets() {
  const t = useTranslations("tickets");
  const { ref, revealed } = useReveal<HTMLElement>();
  const carouselRef = useRef<HTMLDivElement | null>(null);
  const founderCardRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const el = carouselRef.current;
    if (!el) return;

    let isDown = false;
    let startX = 0;
    let startScroll = 0;
    el.style.cursor = "grab";

    const onMouseDown = (e: MouseEvent) => {
      isDown = true;
      el.style.cursor = "grabbing";
      el.style.scrollBehavior = "auto";
      startX = e.pageX;
      startScroll = el.scrollLeft;
    };
    const onMouseUp = () => {
      isDown = false;
      el.style.cursor = "grab";
      el.style.scrollBehavior = "smooth";
    };
    const onMouseMove = (e: MouseEvent) => {
      if (!isDown) return;
      e.preventDefault();
      el.scrollLeft = startScroll - (e.pageX - startX);
    };

    el.addEventListener("mousedown", onMouseDown);
    window.addEventListener("mouseup", onMouseUp);
    window.addEventListener("mousemove", onMouseMove);

    const founderEl = founderCardRef.current;
    if (founderEl) {
      el.scrollLeft = founderEl.offsetLeft - (el.clientWidth - founderEl.clientWidth) / 2;
    }

    return () => {
      el.removeEventListener("mousedown", onMouseDown);
      window.removeEventListener("mouseup", onMouseUp);
      window.removeEventListener("mousemove", onMouseMove);
    };
  }, []);

  const scrollPrev = () => carouselRef.current?.scrollBy({ left: -300, behavior: "smooth" });
  const scrollNext = () => carouselRef.current?.scrollBy({ left: 300, behavior: "smooth" });

  const founderTier = FULL_PASS_TIERS.find((tier) => tier.id === "founder")!;
  const maxPrice = Math.max(...FULL_PASS_TIERS.map((tier) => tier.priceMxn));
  const savings = maxPrice - founderTier.priceMxn;
  const features = t.raw("features") as string[];

  return (
    <section
      id="boletos"
      ref={ref}
      className={`${styles.section} ${reveal.reveal}`}
      style={revealStyle(revealed)}
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={TICKETS_BG_IMG} alt="" className={styles.bgImage} />
      <div className={styles.washOverlay} />

      <div className={styles.contentWrap}>
        <div className={styles.headerBlock}>
          <div className={styles.eyebrow}>{t("eyebrow")}</div>
          <h2 className={styles.heading}>{t("heading")}</h2>
          <div className={styles.subtext}>{t("subtext")}</div>
        </div>

        <div className={styles.featureRow}>
          {features.map((f) => (
            <span key={f} className={styles.featureBadge}>
              ✓ {f}
            </span>
          ))}
        </div>

        <div className={styles.carouselWrap}>
          <div ref={carouselRef} className={`tf-carousel-track ${styles.track}`}>
            {CAROUSEL_ORDER.map((tierId) => {
              const tier = FULL_PASS_TIERS.find((t2) => t2.id === tierId)!;
              const isFounder = tierId === "founder";
              return (
                <div
                  key={tierId}
                  ref={isFounder ? founderCardRef : undefined}
                  className={`${styles.tierCard} ${isFounder ? styles.tierCardFounder : ""}`}
                >
                  <div className={styles.tierLabel}>{t(`tiers.${tierId}.label`)}</div>
                  <div className={styles.tierPrice}>{formatMxn(tier.priceMxn)}</div>
                  {isFounder && <div className={styles.tierNote}>{t("tiers.founder.note")}</div>}
                  <div className={styles.tierValidity}>{t(`tiers.${tierId}.validity`)}</div>
                  <a
                    href={TICKET_URL}
                    target="_blank"
                    rel="noopener"
                    className={`${styles.tierCta} tf-btn tf-btn-fill-aqua`}
                  >
                    {t("buyButton")}
                  </a>
                </div>
              );
            })}
          </div>

          <button
            onClick={scrollPrev}
            aria-label={t("prevAriaLabel")}
            className={`tf-carousel-btn ${styles.navBtn} ${styles.navBtnPrev}`}
          >
            ‹
          </button>
          <button
            onClick={scrollNext}
            aria-label={t("nextAriaLabel")}
            className={`tf-carousel-btn ${styles.navBtn} ${styles.navBtnNext}`}
          >
            ›
          </button>
        </div>

        <p className={styles.savingsNote}>{t("savingsNote", { amount: formatMxn(savings) })}</p>
      </div>
    </section>
  );
}
