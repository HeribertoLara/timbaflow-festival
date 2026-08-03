"use client";

import { useTranslations } from "next-intl";
import { THE_PALM_COORDS, THE_PALM_EMBED_SRC } from "@/lib/data";
import { useReveal, revealStyle } from "./useReveal";
import styles from "./LocationSection.module.css";
import reveal from "./reveal.module.css";

const THE_PALM_MAPS_URL = `https://www.google.com/maps/search/?api=1&query=${THE_PALM_COORDS.lat}%2C${THE_PALM_COORDS.lng}`;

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
          <a href={THE_PALM_MAPS_URL} target="_blank" rel="noopener" className={styles.mapLink}>
            {t("mapLink")}
          </a>
        </div>
        <div className={styles.mapFrameWrap}>
          <iframe
            src={THE_PALM_EMBED_SRC}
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
    </section>
  );
}
