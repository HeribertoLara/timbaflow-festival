"use client";

import { useTranslations } from "next-intl";
import { HOTEL_FLYER_IMG, VENUE_EMBED_SRC, VENUE_MAPS_URL } from "@/lib/data";
import { useReveal, revealStyle } from "./useReveal";
import styles from "./LocationSection.module.css";
import reveal from "./reveal.module.css";

export default function LocationSection() {
  const t = useTranslations("location");
  const { ref, revealed } = useReveal<HTMLElement>();

  return (
    <section
      id="ubicacion"
      ref={ref}
      className={`${styles.section} ${reveal.reveal}`}
      style={revealStyle(revealed)}
    >
      <div className={styles.grid}>
        <div>
          <div className={styles.eyebrow}>{t("eyebrow")}</div>
          <h2 className={styles.heading}>
            {t("heading1")}
            <br />
            {t("heading2")}
          </h2>
          <p className={styles.body}>{t("body")}</p>
          <a href={VENUE_MAPS_URL} target="_blank" rel="noopener" className={styles.mapLink}>
            {t("mapLink")}
          </a>
        </div>
        <div className={styles.mapFrameWrap}>
          <iframe
            src={VENUE_EMBED_SRC}
            width="100%"
            height="100%"
            className={styles.mapFrame}
            allowFullScreen
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            title={t("mapEmbedTitle")}
          />
        </div>
      </div>
      <div className={styles.hotelFlyerWrap}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={HOTEL_FLYER_IMG} alt={t("hotelFlyerAlt")} className={styles.hotelFlyer} loading="lazy" />
      </div>
    </section>
  );
}
