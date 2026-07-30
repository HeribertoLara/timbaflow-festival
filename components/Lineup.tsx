"use client";

import { useTranslations } from "next-intl";
import { useEffect, useRef } from "react";
import { ARTISTS } from "@/lib/data";
import { useReveal } from "./useReveal";

export default function Lineup() {
  const t = useTranslations("lineup");
  const { ref: sectionRef, revealed } = useReveal<HTMLElement>();
  const carouselRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const el = carouselRef.current;
    if (!el) return;

    let isDown = false;
    let isPaused = false;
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
    const onMouseEnter = () => {
      isPaused = true;
    };
    const onMouseLeave = () => {
      isPaused = false;
    };

    el.addEventListener("mousedown", onMouseDown);
    el.addEventListener("mouseenter", onMouseEnter);
    el.addEventListener("mouseleave", onMouseLeave);
    window.addEventListener("mouseup", onMouseUp);
    window.addEventListener("mousemove", onMouseMove);

    const autoplay = window.setInterval(() => {
      if (isDown || isPaused) return;
      const cardWidth = el.firstElementChild instanceof HTMLElement
        ? el.firstElementChild.offsetWidth + 26
        : 300;
      const atEnd = el.scrollLeft + el.clientWidth >= el.scrollWidth - cardWidth / 2;
      if (atEnd) {
        el.scrollTo({ left: 0, behavior: "smooth" });
      } else {
        el.scrollBy({ left: cardWidth, behavior: "smooth" });
      }
    }, 3500);

    return () => {
      el.removeEventListener("mousedown", onMouseDown);
      el.removeEventListener("mouseenter", onMouseEnter);
      el.removeEventListener("mouseleave", onMouseLeave);
      window.removeEventListener("mouseup", onMouseUp);
      window.removeEventListener("mousemove", onMouseMove);
      window.clearInterval(autoplay);
    };
  }, []);

  const scrollPrev = () => carouselRef.current?.scrollBy({ left: -300, behavior: "smooth" });
  const scrollNext = () => carouselRef.current?.scrollBy({ left: 300, behavior: "smooth" });

  return (
    <section
      id="lineup"
      ref={sectionRef}
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        padding: "32px 0",
        background: "oklch(85% 0.06 200)",
        overflow: "hidden",
      }}
    >
      <div style={{ textAlign: "center", marginBottom: 36, padding: "0 24px" }}>
        <div
          style={{
            fontSize: 12,
            letterSpacing: 4,
            textTransform: "uppercase",
            fontWeight: 700,
            color: "oklch(75% 0.17 25)",
            marginBottom: 16,
          }}
        >
          {t("eyebrow")}
        </div>
        <h2
          style={{
            fontFamily: "var(--font-title)",
            fontWeight: 700,
            fontSize: "clamp(38px,6vw,72px)",
            letterSpacing: 1,
            margin: 0,
            color: "oklch(20% 0.06 250)",
          }}
        >
          {t("heading")}
        </h2>
        <div style={{ fontSize: 14, opacity: 0.65, marginTop: 10 }}>{t("subtext")}</div>
      </div>

      <div style={{ position: "relative", maxWidth: 1400, margin: "0 auto", padding: "0 24px" }}>
        <div
          ref={carouselRef}
          className="tf-carousel-track"
          style={{
            display: "flex",
            gap: 26,
            overflowX: "auto",
            scrollSnapType: "x proximity",
            padding: "8px calc(11vw) 32px 4px",
            scrollbarWidth: "none",
          }}
        >
          {ARTISTS.map((artist, i) => {
            const delay = Math.min(i, 5) * 0.08;
            return (
              <div
                key={artist.name}
                className="tf-artist-card"
                style={{
                  opacity: revealed ? 1 : 0,
                  transform: `translateY(${revealed ? 0 : 46}px) scale(${revealed ? 1 : 0.94})`,
                  transitionProperty: "opacity, transform",
                  transitionDuration: "0.7s",
                  transitionTimingFunction: "cubic-bezier(0.16,1,0.3,1)",
                  transitionDelay: `${delay}s`,
                  flex: "0 0 auto",
                  width: "min(78vw,260px)",
                  scrollSnapAlign: "center",
                  position: "relative",
                  borderRadius: 20,
                  overflow: "hidden",
                  aspectRatio: "3/4",
                  background: "oklch(25% 0.03 250)",
                  cursor: "pointer",
                  boxShadow: "0 10px 30px oklch(0% 0 0 / 0.25)",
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
                    background:
                      "linear-gradient(180deg,transparent 35%, oklch(15% 0.05 250 / 0.94) 100%)",
                  }}
                />
                <div
                  style={{
                    position: "absolute",
                    top: 16,
                    left: 16,
                    width: 34,
                    height: 34,
                    borderRadius: "50%",
                    border: "1.5px solid oklch(98% 0.005 90 / 0.5)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontSize: 11,
                    fontWeight: 800,
                    letterSpacing: 1,
                    backdropFilter: "blur(4px)",
                    background: "oklch(15% 0.05 250 / 0.3)",
                  }}
                >
                  {String(i + 1).padStart(2, "0")}
                </div>
                <div style={{ position: "absolute", left: 20, right: 20, bottom: 20 }}>
                  <div
                    style={{
                      fontFamily: "var(--font-title)",
                      fontWeight: 700,
                      fontSize: 24,
                      letterSpacing: 1,
                      lineHeight: 1.1,
                    }}
                  >
                    {artist.name}
                  </div>
                  <div
                    style={{
                      fontSize: 10,
                      letterSpacing: 2,
                      textTransform: "uppercase",
                      color: "oklch(75% 0.17 25)",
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
                      onClick={(e) => e.stopPropagation()}
                      style={{
                        display: "inline-block",
                        marginTop: 8,
                        fontSize: 12,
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
            );
          })}
        </div>

        <button
          onClick={scrollPrev}
          aria-label={t("prevAriaLabel")}
          className="tf-carousel-btn"
          style={{
            position: "absolute",
            left: -8,
            top: "calc(50% - 24px)",
            transform: "translateY(-50%)",
            width: 48,
            height: 48,
            borderRadius: "50%",
            border: "none",
            background: "oklch(98% 0.005 90 / 0.12)",
            color: "oklch(98% 0.005 90)",
            backdropFilter: "blur(6px)",
            cursor: "pointer",
            fontSize: 20,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            zIndex: 3,
          }}
        >
          ‹
        </button>
        <button
          onClick={scrollNext}
          aria-label={t("nextAriaLabel")}
          className="tf-carousel-btn"
          style={{
            position: "absolute",
            right: -8,
            top: "calc(50% - 24px)",
            transform: "translateY(-50%)",
            width: 48,
            height: 48,
            borderRadius: "50%",
            border: "none",
            background: "oklch(98% 0.005 90 / 0.12)",
            color: "oklch(98% 0.005 90)",
            backdropFilter: "blur(6px)",
            cursor: "pointer",
            fontSize: 20,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            zIndex: 3,
          }}
        >
          ›
        </button>
      </div>
    </section>
  );
}
