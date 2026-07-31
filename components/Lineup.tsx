"use client";

import { useTranslations } from "next-intl";
import { useEffect, useRef, useState } from "react";
import { ARTISTS } from "@/lib/data";
import { useReveal } from "./useReveal";

const CORAL = "oklch(52% 0.19 25)";
const NAVY = "oklch(20% 0.06 250)";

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
        floatRef.current.style.transform = `translate3d(${current.current.x}px, ${current.current.y}px, 0)`;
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
        card.style.transform = `translate(${restX}px, calc(${restY}px + ${p * -130}%)) rotate(${rotate}deg) scale(${scale})`;
        card.style.opacity = String(Math.max(0, 1 - p * 1.15));
        card.style.zIndex = String(n - i);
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
    <section
      id="lineup"
      ref={sectionRef}
      className="tf-panel-fill"
      style={{
        width: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        padding: "20px 0",
        background: "oklch(85% 0.06 200)",
      }}
    >
      <div style={{ textAlign: "center", marginBottom: 16, padding: "0 24px" }}>
        <div
          style={{
            fontSize: 11,
            letterSpacing: 4,
            textTransform: "uppercase",
            fontWeight: 700,
            color: CORAL,
            marginBottom: 8,
          }}
        >
          {t("eyebrow")}
        </div>
        <h2
          style={{
            fontFamily: "var(--font-title)",
            fontWeight: 700,
            fontSize: "clamp(28px,4.2vw,48px)",
            letterSpacing: 1,
            margin: 0,
            color: NAVY,
          }}
        >
          {t("heading")}
        </h2>
        <div style={{ fontSize: 13, opacity: 0.65, marginTop: 6, color: NAVY }}>{t("subtext")}</div>
      </div>

      {/* Desktop: index list with cursor-follow photo reveal */}
      <div
        className="tf-lineup-desktop"
        ref={listRef}
        onMouseMove={onListMouseMove}
        onMouseLeave={() => setHoveredIndex(null)}
        style={{ position: "relative", maxWidth: 900, width: "100%", margin: "0 auto", padding: "0 24px" }}
      >
        {ARTISTS.map((artist, i) => {
          const delay = Math.min(i, 6) * 0.05;
          const active = hoveredIndex === i;
          const dimmed = hoveredIndex !== null && !active;
          return (
            <div
              key={artist.name}
              onMouseEnter={() => setHoveredIndex(i)}
              style={{
                display: "flex",
                alignItems: "baseline",
                gap: 20,
                padding: "7px 4px",
                borderBottom: "1px solid oklch(20% 0.06 250 / 0.18)",
                cursor: "pointer",
                clipPath: revealed ? "inset(0 0% 0 0)" : "inset(0 100% 0 0)",
                opacity: revealed ? 1 : 0,
                transition: `clip-path 0.7s cubic-bezier(0.16,1,0.3,1) ${delay}s, opacity 0.5s ease ${delay}s`,
              }}
            >
              <div
                style={{
                  fontSize: 13,
                  fontWeight: 700,
                  color: NAVY,
                  opacity: dimmed ? 0.25 : 0.5,
                  minWidth: 26,
                  transition: "opacity 0.3s ease",
                }}
              >
                {String(i + 1).padStart(2, "0")}
              </div>
              <div
                style={{
                  fontFamily: "var(--font-title)",
                  fontWeight: 700,
                  fontSize: "clamp(17px,2.6vw,28px)",
                  letterSpacing: 0.5,
                  color: active ? CORAL : NAVY,
                  opacity: dimmed ? 0.35 : 1,
                  transition: "color 0.3s ease, opacity 0.3s ease",
                  flex: 1,
                }}
              >
                {artist.name}
              </div>
              <div
                style={{
                  fontSize: 11,
                  letterSpacing: 1.5,
                  textTransform: "uppercase",
                  fontWeight: 700,
                  color: NAVY,
                  opacity: dimmed ? 0.2 : 0.6,
                  transition: "opacity 0.3s ease",
                  whiteSpace: "nowrap",
                }}
              >
                {t(artist.isGroup ? "roleGroup" : "roleSolo")}
              </div>
            </div>
          );
        })}

        {/* Floating cursor-follow photo */}
        <div
          ref={floatRef}
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            width: 220,
            height: 290,
            pointerEvents: "none",
            zIndex: 5,
            opacity: hoveredIndex !== null ? 1 : 0,
            transition: "opacity 0.25s ease",
          }}
        >
          {hoveredIndex !== null && (
            <div
              key={hoveredIndex}
              style={{
                width: "100%",
                height: "100%",
                borderRadius: 4,
                overflow: "hidden",
                boxShadow: "0 20px 40px oklch(0% 0 0 / 0.3)",
                animation: "tf-photo-reveal 0.5s cubic-bezier(0.16,1,0.3,1) both",
              }}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={ARTISTS[hoveredIndex].img}
                alt={ARTISTS[hoveredIndex].name}
                style={{
                  width: "100%",
                  height: "100%",
                  objectFit: "cover",
                  objectPosition: ARTISTS[hoveredIndex].pos,
                }}
              />
            </div>
          )}
        </div>

        <div
          style={{
            position: "absolute",
            right: 4,
            bottom: -6,
            fontSize: 11,
            fontWeight: 700,
            letterSpacing: 1,
            color: NAVY,
            opacity: hoveredIndex !== null ? 0.6 : 0,
            transition: "opacity 0.3s ease",
          }}
        >
          {String((hoveredIndex ?? 0) + 1).padStart(2, "0")} / {String(ARTISTS.length).padStart(2, "0")}
        </div>
      </div>

      {/* Mobile: scroll-driven photo stack — each card flips away upward to reveal the next */}
      <div
        className="tf-lineup-mobile"
        ref={stackOuterRef}
        style={{ position: "relative", height: `${ARTISTS.length * 55}vh` }}
      >
        <div
          style={{
            position: "sticky",
            top: 0,
            height: "100vh",
            overflow: "hidden",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            padding: "0 32px",
          }}
        >
          <div style={{ position: "relative", width: "100%", maxWidth: 340, aspectRatio: "4/5" }}>
            {ARTISTS.map((artist, i) => (
              <div
                key={artist.name}
                ref={(el) => {
                  cardRefs.current[i] = el;
                }}
                style={{
                  position: "absolute",
                  inset: 0,
                  borderRadius: 6,
                  overflow: "hidden",
                  background: "oklch(25% 0.03 250)",
                  boxShadow: "0 16px 40px oklch(0% 0 0 / 0.35)",
                  willChange: "transform, opacity",
                }}
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={artist.img}
                  alt={artist.name}
                  style={{
                    width: "100%",
                    height: "100%",
                    objectFit: "cover",
                    objectPosition: artist.pos,
                    filter: "saturate(1.1)",
                  }}
                />
                <div
                  style={{
                    position: "absolute",
                    inset: 0,
                    background: "linear-gradient(180deg,transparent 40%, oklch(15% 0.05 250 / 0.94) 100%)",
                  }}
                />
                <div
                  style={{
                    position: "absolute",
                    top: 14,
                    left: 14,
                    padding: "4px 10px",
                    borderRadius: 4,
                    fontSize: 11,
                    fontWeight: 800,
                    letterSpacing: 1,
                    backdropFilter: "blur(4px)",
                    background: "oklch(15% 0.05 250 / 0.35)",
                    color: "oklch(98% 0.005 90)",
                  }}
                >
                  {String(i + 1).padStart(2, "0")}
                </div>
                <div style={{ position: "absolute", left: 18, right: 18, bottom: 16 }}>
                  <div
                    style={{
                      fontFamily: "var(--font-title)",
                      fontWeight: 700,
                      fontSize: "clamp(22px,6vw,30px)",
                      letterSpacing: 0.5,
                      lineHeight: 1.1,
                      color: "oklch(98% 0.005 90)",
                    }}
                  >
                    {artist.name}
                  </div>
                  <div
                    style={{
                      fontSize: 11,
                      letterSpacing: 1.5,
                      textTransform: "uppercase",
                      color: CORAL,
                      fontWeight: 700,
                      marginTop: 6,
                    }}
                  >
                    {t(artist.isGroup ? "roleGroup" : "roleSolo")}
                  </div>
                  {artist.instagram && (
                    <a
                      href={`https://instagram.com/${artist.instagram}`}
                      target="_blank"
                      rel="noopener"
                      style={{
                        display: "inline-block",
                        marginTop: 6,
                        fontSize: 13,
                        fontWeight: 600,
                        color: "oklch(92% 0.01 90 / 0.85)",
                        textDecoration: "none",
                      }}
                    >
                      @{artist.instagram}
                    </a>
                  )}
                </div>
              </div>
            ))}
          </div>

          <div
            ref={counterRef}
            style={{
              position: "absolute",
              bottom: 24,
              left: "50%",
              transform: "translateX(-50%)",
              fontSize: 12,
              fontWeight: 700,
              letterSpacing: 1,
              color: NAVY,
              opacity: 0.6,
            }}
          >
            01 / {String(ARTISTS.length).padStart(2, "0")}
          </div>
        </div>
      </div>
    </section>
  );
}
