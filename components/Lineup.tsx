"use client";

import { useEffect, useRef, useState } from "react";
import { useTranslations } from "next-intl";
import { FiChevronsDown } from "react-icons/fi";
import { ARTISTS, type Artist } from "@/lib/data";
import styles from "./Lineup.module.css";

const ARTIST_COUNT = ARTISTS.length;
const ANGLE_STEP = 360 / ARTIST_COUNT;
const VISIBLE_ARC_DEG = 70;
const ROTATE_FACTOR = 0.3;

type WheelConfig = {
  radiusX: number;
  radiusY: number;
};

const DESKTOP_CONFIG: WheelConfig = { radiusX: 860, radiusY: 108 };
const MOBILE_CONFIG: WheelConfig = { radiusX: 330, radiusY: 60 };

function clamp(value: number, lo: number, hi: number) {
  return Math.min(hi, Math.max(lo, value));
}

function normalizeAngle(deg: number) {
  let a = deg % 360;
  if (a > 180) a -= 360;
  if (a <= -180) a += 360;
  return a;
}

export default function Lineup() {
  const t = useTranslations("lineup");
  const wheelOuterRef = useRef<HTMLDivElement | null>(null);
  const cardRefs = useRef<(HTMLLIElement | null)[]>([]);
  const activeFlagsRef = useRef<boolean[]>(new Array(ARTIST_COUNT).fill(false));
  const [reducedMotion, setReducedMotion] = useState(false);
  const [revealedIndex, setRevealedIndex] = useState<number | null>(null);
  const revealedIndexRef = useRef<number | null>(null);
  revealedIndexRef.current = revealedIndex;

  useEffect(() => {
    const mql = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReducedMotion(mql.matches);
    const onChange = (e: MediaQueryListEvent) => setReducedMotion(e.matches);
    mql.addEventListener("change", onChange);
    return () => mql.removeEventListener("change", onChange);
  }, []);

  // Pinned-scroll wheel: a single continuous scroll progress spins a full circle
  // of 16 evenly-spaced cards. Only the front-facing arc (|theta| < VISIBLE_ARC_DEG)
  // renders — cards never overlap because they're always ANGLE_STEP apart; they
  // disappear by rotating to the back of the wheel, not by stacking.
  useEffect(() => {
    if (reducedMotion) return;
    const outer = wheelOuterRef.current;
    if (!outer) return;

    const breakpoint = window.matchMedia("(min-width: 720px)");
    let config: WheelConfig = breakpoint.matches ? DESKTOP_CONFIG : MOBILE_CONFIG;
    const onBreakpointChange = () => {
      config = breakpoint.matches ? DESKTOP_CONFIG : MOBILE_CONFIG;
    };
    onBreakpointChange();

    let ticking = false;
    const update = () => {
      ticking = false;
      const rect = outer.getBoundingClientRect();
      const vh = window.innerHeight;
      const scrollable = rect.height - vh;
      const progress = scrollable > 0 ? clamp(-rect.top / scrollable, 0, 1) : 0;
      const rotation = progress * 360;

      let revealedStillActive = true;

      cardRefs.current.forEach((card, i) => {
        if (!card) return;
        const theta = normalizeAngle(rotation - i * ANGLE_STEP);
        const absTheta = Math.abs(theta);
        const front = clamp(1 - absTheta / VISIBLE_ARC_DEG, 0, 1);
        const visibility = Math.pow(front, 1.4);
        const thetaRad = (theta * Math.PI) / 180;

        const x = config.radiusX * Math.sin(thetaRad);
        const y = config.radiusY * (1 - Math.cos(thetaRad));
        const rotate = theta * ROTATE_FACTOR;
        const scale = 0.6 + 0.4 * visibility;
        const opacity = absTheta >= VISIBLE_ARC_DEG ? 0 : visibility;
        const zIndex = Math.round(1000 * visibility);
        const isActive = opacity > 0.05;

        card.style.setProperty("--tf-wheel-x", `${x}px`);
        card.style.setProperty("--tf-wheel-y", `${y}px`);
        card.style.setProperty("--tf-wheel-rotate", `${rotate}deg`);
        card.style.setProperty("--tf-wheel-scale", String(scale));
        card.style.setProperty("--tf-wheel-opacity", String(opacity));
        card.style.setProperty("--tf-wheel-z", String(zIndex));
        card.classList.toggle(styles.cardActive, isActive);
        activeFlagsRef.current[i] = isActive;

        if (i === revealedIndexRef.current && !isActive) revealedStillActive = false;
      });

      if (!revealedStillActive) setRevealedIndex(null);
    };

    let rafId: number | null = null;
    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      rafId = requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    breakpoint.addEventListener("change", onBreakpointChange);
    return () => {
      if (rafId !== null) cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      breakpoint.removeEventListener("change", onBreakpointChange);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [reducedMotion]);

  const handleTap = (i: number) => {
    setRevealedIndex((cur) => (cur === i ? null : i));
  };

  const handleKeyDown = (e: React.KeyboardEvent, i: number) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      handleTap(i);
    }
  };

  const handleSkip = () => {
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    document.getElementById("horario")?.scrollIntoView({
      behavior: reduceMotion ? "auto" : "smooth",
      block: "start",
    });
  };

  const renderCard = (artist: Artist, i: number) => (
    <div className={styles.cardInner}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={artist.img}
        alt={artist.name}
        draggable={false}
        className={styles.cardImg}
        style={{ objectPosition: artist.pos }}
      />
      {!artist.flyer && (
        <>
          <div className={styles.cardOverlay} />
          <span className={styles.cardBadge}>{String(i + 1).padStart(2, "0")}</span>
          <div className={styles.cardTextBlock}>
            <h3 className={styles.cardName}>{artist.name}</h3>
            <p className={styles.cardRole}>{t(artist.isGroup ? "roleGroup" : "roleSolo")}</p>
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
        </>
      )}
    </div>
  );

  const headerContent = (
    <>
      <p className={styles.eyebrow}>{t("eyebrow")}</p>
      <h2 className={styles.heading}>{t("heading")}</h2>
      <p className={styles.subtext}>{t("subtext")}</p>
    </>
  );

  return (
    <section id="lineup" className={styles.section}>
      {reducedMotion ? (
        <>
          <div className={styles.headerBlock}>{headerContent}</div>
          <ul className={styles.staticGrid}>
            {ARTISTS.map((artist, i) => (
              <li key={artist.name} className={`${styles.card} ${styles.cardStatic}`}>
                {renderCard(artist, i)}
              </li>
            ))}
          </ul>
        </>
      ) : (
        <div ref={wheelOuterRef} className={styles.wheelOuter}>
          <div className={styles.wheelSticky}>
            <div className={`${styles.headerBlock} ${styles.headerBlockPinned}`}>{headerContent}</div>
            <ul className={styles.wheelFrame}>
              {ARTISTS.map((artist, i) => (
                <li
                  key={artist.name}
                  ref={(el) => {
                    cardRefs.current[i] = el;
                  }}
                  className={`${styles.card} ${activeFlagsRef.current[i] ? styles.cardActive : ""} ${
                    revealedIndex === i ? styles.cardRevealed : ""
                  }`}
                  onClick={() => !artist.flyer && handleTap(i)}
                  onKeyDown={!artist.flyer ? (e) => handleKeyDown(e, i) : undefined}
                  role={!artist.flyer ? "button" : undefined}
                  tabIndex={!artist.flyer ? 0 : undefined}
                  aria-label={!artist.flyer ? artist.name : undefined}
                >
                  {renderCard(artist, i)}
                </li>
              ))}
            </ul>

            <button
              onClick={handleSkip}
              aria-label={t("skipAriaLabel")}
              className={styles.skipBtn}
            >
              <FiChevronsDown />
            </button>
          </div>
        </div>
      )}
    </section>
  );
}
