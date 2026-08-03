"use client";

import { useTranslations } from "next-intl";
import { useEffect, useRef, useState } from "react";
import { ARTISTS } from "@/lib/data";
import { useReveal } from "./useReveal";
import styles from "./Lineup.module.css";

export default function Lineup() {
  const t = useTranslations("lineup");
  const { ref: sectionRef, revealed } = useReveal<HTMLElement>();
  const listRef = useRef<HTMLDivElement | null>(null);
  const floatRef = useRef<HTMLDivElement | null>(null);
  const target = useRef({ x: 0, y: 0 });
  const current = useRef({ x: 0, y: 0 });
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
  const stackOuterRef = useRef<HTMLDivElement | null>(null);
  const cardRefs = useRef<(HTMLDivElement | null)[]>([]);
  const counterRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    let frame: number;
    const loop = () => {
      current.current.x += (target.current.x - current.current.x) * 0.16;
      current.current.y += (target.current.y - current.current.y) * 0.16;
      if (floatRef.current) {
        floatRef.current.style.setProperty("--tf-float-x", `${current.current.x}px`);
        floatRef.current.style.setProperty("--tf-float-y", `${current.current.y}px`);
      }
      frame = requestAnimationFrame(loop);
    };
    frame = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(frame);
  }, []);

  useEffect(() => {
    const n = ARTISTS.length;
    let ticking = false;
    const update = () => {
      ticking = false;
      const outer = stackOuterRef.current;
      if (!outer) return;
      const rect = outer.getBoundingClientRect();
      const vh = window.innerHeight;
      const scrollable = rect.height - vh;
      const progress = scrollable > 0 ? Math.min(1, Math.max(0, -rect.top / scrollable)) : 0;

      cardRefs.current.forEach((card, i) => {
        if (!card) return;
        const p = Math.min(1, Math.max(0, progress * n - i));
        const restX = Math.min(i, 3) * 4;
        const restY = Math.min(i, 3) * 4;
        const restRotate = (i % 2 === 0 ? 1 : -1) * (2 + (i % 3));
        const rotate = restRotate + p * (i % 2 === 0 ? -16 : 16);
        const scale = 1 - p * 0.06;
        card.style.setProperty("--tf-card-tx", `${restX}px`);
        card.style.setProperty("--tf-card-ty", `calc(${restY}px + ${p * -130}%)`);
        card.style.setProperty("--tf-card-rotate", `${rotate}deg`);
        card.style.setProperty("--tf-card-scale", String(scale));
        card.style.setProperty("--tf-card-opacity", String(Math.max(0, 1 - p * 1.15)));
        card.style.setProperty("--tf-card-z", String(n - i));
      });

      const activeIdx = Math.min(n - 1, Math.floor(progress * n));
      if (counterRef.current) {
        counterRef.current.textContent = `${String(activeIdx + 1).padStart(2, "0")} / ${String(n).padStart(2, "0")}`;
      }
    };
    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  const onListMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = listRef.current?.getBoundingClientRect();
    if (!rect) return;
    target.current = {
      x: e.clientX - rect.left + 28,
      y: e.clientY - rect.top - 190,
    };
  };

  return (
    <section id="lineup" ref={sectionRef} className={`${styles.section} tf-panel-fill`}>
      <div className={styles.headerBlock}>
        <div className={styles.eyebrow}>{t("eyebrow")}</div>
        <h2 className={styles.heading}>{t("heading")}</h2>
        <div className={styles.subtext}>{t("subtext")}</div>
      </div>

      {/* Desktop: index list with cursor-follow photo reveal */}
      <div
        className={`tf-lineup-desktop ${styles.desktopList}`}
        ref={listRef}
        onMouseMove={onListMouseMove}
        onMouseLeave={() => setHoveredIndex(null)}
      >
        {ARTISTS.map((artist, i) => {
          const delay = Math.min(i, 6) * 0.05;
          const active = hoveredIndex === i;
          const dimmed = hoveredIndex !== null && !active;
          return (
            <div
              key={artist.name}
              onMouseEnter={() => setHoveredIndex(i)}
              className={`${styles.row} ${active ? styles.rowActive : ""} ${dimmed ? styles.rowDimmed : ""}`}
              style={
                {
                  "--tf-row-clip": revealed ? "inset(0 0% 0 0)" : "inset(0 100% 0 0)",
                  "--tf-row-opacity": revealed ? 1 : 0,
                  "--tf-row-delay": `${delay}s`,
                } as React.CSSProperties
              }
            >
              <div className={styles.rowIndex}>{String(i + 1).padStart(2, "0")}</div>
              <div className={styles.rowName}>{artist.name}</div>
              <div className={styles.rowRole}>{t(artist.isGroup ? "roleGroup" : "roleSolo")}</div>
            </div>
          );
        })}

        {/* Floating cursor-follow photo */}
        <div
          ref={floatRef}
          className={`${styles.floatingPhoto} ${hoveredIndex !== null ? styles.floatingPhotoVisible : ""}`}
        >
          {hoveredIndex !== null && (
            <div key={hoveredIndex} className={styles.photoInner}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={ARTISTS[hoveredIndex].img}
                alt={ARTISTS[hoveredIndex].name}
                className={styles.photoImg}
                style={{ objectPosition: ARTISTS[hoveredIndex].pos }}
              />
            </div>
          )}
        </div>

        <div
          className={`${styles.counterFloating} ${hoveredIndex !== null ? styles.counterFloatingVisible : ""}`}
        >
          {String((hoveredIndex ?? 0) + 1).padStart(2, "0")} / {String(ARTISTS.length).padStart(2, "0")}
        </div>
      </div>

      {/* Mobile: scroll-driven photo stack — each card flips away upward to reveal the next */}
      <div
        className={`tf-lineup-mobile ${styles.mobileStack}`}
        ref={stackOuterRef}
        style={{ "--tf-stack-height": `${ARTISTS.length * 55}vh` } as React.CSSProperties}
      >
        <div className={styles.stackSticky}>
          <div className={styles.stackFrame}>
            {ARTISTS.map((artist, i) => (
              <div
                key={artist.name}
                ref={(el) => {
                  cardRefs.current[i] = el;
                }}
                className={styles.stackCard}
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={artist.img}
                  alt={artist.name}
                  className={styles.cardImg}
                  style={{ objectPosition: artist.pos }}
                />
                <div className={styles.cardOverlay} />
                <div className={styles.cardBadge}>{String(i + 1).padStart(2, "0")}</div>
                <div className={styles.cardTextBlock}>
                  <div className={styles.cardName}>{artist.name}</div>
                  <div className={styles.cardRole}>{t(artist.isGroup ? "roleGroup" : "roleSolo")}</div>
                  {artist.instagram && (
                    <a
                      href={`https://instagram.com/${artist.instagram}`}
                      target="_blank"
                      rel="noopener"
                      className={styles.cardInstagram}
                    >
                      @{artist.instagram}
                    </a>
                  )}
                </div>
              </div>
            ))}
          </div>

          <div ref={counterRef} className={styles.counterFixed}>
            01 / {String(ARTISTS.length).padStart(2, "0")}
          </div>
        </div>
      </div>
    </section>
  );
}
