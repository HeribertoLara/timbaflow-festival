"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";
import { SCHEDULE_DAYS } from "@/lib/data";
import { useReveal, revealStyle } from "./useReveal";
import reveal from "./reveal.module.css";
import styles from "./Schedule.module.css";

export default function Schedule() {
  const t = useTranslations("schedule");
  const { ref, revealed } = useReveal<HTMLElement>();
  const [openDays, setOpenDays] = useState<Record<string, boolean>>({});

  return (
    <section
      id="horario"
      ref={ref}
      className={`${styles.section} ${reveal.reveal}`}
      style={revealStyle(revealed)}
    >
      <div className={styles.headerBlock}>
        <div className={styles.eyebrow}>{t("eyebrow")}</div>
        <h2 className={styles.heading}>{t("heading")}</h2>
        <div className={styles.subtext}>{t("subtext")}</div>
      </div>

      <div className={styles.grid}>
        {SCHEDULE_DAYS.map((day) => {
          const open = !!openDays[day.day];
          return (
            <div
              key={day.day}
              onClick={() => setOpenDays((s) => ({ ...s, [day.day]: !s[day.day] }))}
              className={`tf-day-card ${styles.dayCard} ${open ? styles.dayCardOpen : ""}`}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={day.img}
                alt={`${t(`days.${day.day}.title`)} — ${t(`days.${day.day}.dateLabel`)}`}
                className={styles.cardImg}
              />
              <div className={styles.cardOverlay} />

              <div className={styles.dateBadge}>{t(`days.${day.day}.dateLabel`)}</div>

              <div className={styles.textBlock}>
                <div className={styles.dayLabel}>
                  {t("dayLabel")} {day.day}
                </div>
                <div className={styles.dayTitle}>{t(`days.${day.day}.title`)}</div>

                <div className={styles.descWrap}>
                  <p className={styles.desc}>{t(`days.${day.day}.desc`)}</p>
                  {day.mapsUrl && (
                    <a
                      href={day.mapsUrl}
                      target="_blank"
                      rel="noopener"
                      onClick={(e) => e.stopPropagation()}
                      className={styles.mapLink}
                    >
                      📍 {t("mapButton")}
                    </a>
                  )}
                </div>

                {!open && <div className={styles.tapHint}>{t("tapHint")}</div>}
              </div>
            </div>
          );
        })}
      </div>

      <p className={styles.footerNote}>{t("footerNote")}</p>
    </section>
  );
}
