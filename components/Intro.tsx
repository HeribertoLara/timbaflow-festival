"use client";

import { useEffect, useRef, useState } from "react";
import { useTranslations } from "next-intl";
import { useReveal, revealStyle } from "./useReveal";
import reveal from "./reveal.module.css";
import styles from "./Intro.module.css";

const TITLE_START = { l: 52, c: 0.19, h: 25 }; // rojo/coral
const TITLE_END = { l: 24, c: 0.08, h: 250 }; // azul oscuro

function lerp(a: number, b: number, t: number) {
  return a + (b - a) * t;
}

function titleColor(progress: number) {
  const l = lerp(TITLE_START.l, TITLE_END.l, progress);
  const c = lerp(TITLE_START.c, TITLE_END.c, progress);
  const h = lerp(TITLE_START.h, TITLE_END.h, progress);
  return `oklch(${l}% ${c} ${h})`;
}

function renderScrollText(
  text: string,
  startIndex: number,
  totalChars: number,
  textProgress: number,
  bandWidth: number
) {
  const words = text.split(/(\s+)/);
  let idx = startIndex;

  return words.map((word, wi) => {
    if (word === "") return null;
    if (/^\s+$/.test(word)) {
      idx += word.length;
      return word;
    }
    const letters = word.split("").map((ch, ci) => {
      const charIndex = idx + ci;
      const threshold = charIndex / totalChars;
      const charProgress = Math.min(1, Math.max(0, (textProgress - threshold) / bandWidth));
      return (
        <span
          key={ci}
          className={styles.char}
          style={{ "--tf-char-color": titleColor(charProgress) } as React.CSSProperties}
        >
          {ch}
        </span>
      );
    });
    idx += word.length;
    return (
      <span key={wi} className={styles.word}>
        {letters}
      </span>
    );
  });
}

export default function Intro() {
  const t = useTranslations("intro");
  const { ref, revealed } = useReveal<HTMLElement>();
  const scrollRef = useRef<HTMLElement | null>(null);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const node = scrollRef.current;
    if (!node) return;

    let ticking = false;
    const update = () => {
      ticking = false;
      const stackRoot = (node.closest(".tf-stack") as HTMLElement | null) ?? node;
      const rect = stackRoot.getBoundingClientRect();
      const vh = window.innerHeight;
      // 0 as soon as the section's top touches the bottom of the viewport (first visible),
      // 1 once it has fully entered and become pinned at the top.
      const raw = (vh - rect.top) / vh;
      setProgress(Math.min(1, Math.max(0, raw)));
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

  const setRefs = (node: HTMLElement | null) => {
    ref.current = node;
    scrollRef.current = node;
  };

  const heading1 = t("heading1");
  const heading2 = t("heading2");
  const totalChars = heading1.length + heading2.length;
  const textProgress = progress;
  const bandWidth = 2 / totalChars;

  return (
    <section ref={setRefs} className={`${styles.section} tf-panel-fill`}>
      <div className={`${styles.contentWrap} ${reveal.reveal}`} style={revealStyle(revealed)}>
        <div className={styles.eyebrow}>{t("eyebrow")}</div>
        <h2 className={styles.heading}>
          {renderScrollText(heading1, 0, totalChars, textProgress, bandWidth)}
          <br />
          {renderScrollText(heading2, heading1.length, totalChars, textProgress, bandWidth)}
        </h2>
        <p className={styles.body}>{t("body")}</p>
      </div>
    </section>
  );
}
