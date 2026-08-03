"use client";

import { useEffect, useRef, useState } from "react";
import { useTranslations } from "next-intl";
import { useReveal, revealStyle } from "./useReveal";
import reveal from "./reveal.module.css";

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
          style={{ color: titleColor(charProgress), transition: "color 0.05s linear" }}
        >
          {ch}
        </span>
      );
    });
    idx += word.length;
    return (
      <span key={wi} style={{ whiteSpace: "nowrap", display: "inline-block" }}>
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
    <section
      ref={setRefs}
      className="tf-panel-fill"
      style={{
        width: "100%",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        padding: "24px",
        textAlign: "center",
        background: "linear-gradient(135deg, oklch(95% 0.02 90), oklch(90% 0.04 200), oklch(88% 0.06 195), oklch(92% 0.03 210), oklch(95% 0.02 90))",
        backgroundSize: "200% 200%",
        animation: "tf-flow-bg 8s ease infinite",
        position: "relative",
      }}
    >
      <div
        className={reveal.reveal}
        style={{ ...revealStyle(revealed), position: "relative", zIndex: 1, maxWidth: 900, margin: "0 auto" }}
      >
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
        }}
      >
        {renderScrollText(heading1, 0, totalChars, textProgress, bandWidth)}
        <br />
        {renderScrollText(heading2, heading1.length, totalChars, textProgress, bandWidth)}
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
