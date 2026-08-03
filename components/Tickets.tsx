"use client";

import { useEffect, useRef } from "react";
import { useTranslations } from "next-intl";
import { FULL_PASS_TIERS, TICKET_URL, TICKETS_BG_IMG } from "@/lib/data";
import { formatMxn } from "@/lib/format";
import { useReveal, revealStyle } from "./useReveal";
import reveal from "./reveal.module.css";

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
      className={reveal.reveal}
      style={{
        ...revealStyle(revealed),
        position: "relative",
        padding: "120px 24px",
        overflow: "hidden",
        background: "oklch(78% 0.07 200)",
      }}
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={TICKETS_BG_IMG}
        alt=""
        style={{
          position: "absolute",
          inset: 0,
          width: "100%",
          height: "100%",
          objectFit: "cover",
          zIndex: 0,
        }}
      />
      <div
        style={{
          position: "absolute",
          inset: 0,
          zIndex: 1,
          background:
            "linear-gradient(180deg, oklch(97% 0.015 95 / 0.2) 0%, oklch(97% 0.015 95 / 0.5) 50%, oklch(97% 0.015 95 / 0.2) 100%)",
        }}
      />

      <div style={{ position: "relative", zIndex: 2 }}>
        <div style={{ textAlign: "center", marginBottom: 40 }}>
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
              fontSize: "clamp(36px,6vw,64px)",
              letterSpacing: 1,
              margin: 0,
              color: "oklch(20% 0.06 250)",
            }}
          >
            {t("heading")}
          </h2>
          <div style={{ fontSize: 14, opacity: 0.75, marginTop: 10, maxWidth: 480, marginLeft: "auto", marginRight: "auto" }}>
            {t("subtext")}
          </div>
        </div>

        <div
          style={{
            maxWidth: 720,
            margin: "0 auto 48px",
            display: "flex",
            flexWrap: "wrap",
            justifyContent: "center",
            gap: 10,
          }}
        >
          {features.map((f) => (
            <span
              key={f}
              style={{
                fontSize: 12,
                fontWeight: 600,
                padding: "6px 14px",
                borderRadius: 100,
                background: "oklch(98% 0.005 90 / 0.1)",
                border: "1px solid oklch(98% 0.005 90 / 0.18)",
              }}
            >
              ✓ {f}
            </span>
          ))}
        </div>

        <div style={{ position: "relative", maxWidth: 1200, margin: "0 auto" }}>
          <div
            ref={carouselRef}
            className="tf-carousel-track"
            style={{
              display: "flex",
              gap: 24,
              overflowX: "auto",
              scrollSnapType: "x proximity",
              padding: "8px calc(18vw) 32px calc(18vw)",
              scrollbarWidth: "none",
            }}
          >
            {CAROUSEL_ORDER.map((tierId) => {
              const tier = FULL_PASS_TIERS.find((t2) => t2.id === tierId)!;
              const isFounder = tierId === "founder";
              return (
                <div
                  key={tierId}
                  ref={isFounder ? founderCardRef : undefined}
                  style={{
                    flex: "0 0 auto",
                    width: isFounder ? "min(84vw,320px)" : "min(78vw,270px)",
                    scrollSnapAlign: "center",
                    borderRadius: 22,
                    padding: isFounder ? "40px 32px" : "32px 26px",
                    background: isFounder
                      ? "linear-gradient(160deg, oklch(52% 0.19 25), oklch(40% 0.16 20))"
                      : "oklch(20% 0.04 250 / 0.8)",
                    border: isFounder ? "none" : "1px solid oklch(98% 0.005 90 / 0.16)",
                    boxShadow: isFounder
                      ? "0 20px 50px oklch(20% 0.1 25 / 0.4)"
                      : "0 10px 30px oklch(0% 0 0 / 0.3)",
                    transform: isFounder ? "scale(1.05)" : "scale(1)",
                    display: "flex",
                    flexDirection: "column",
                  }}
                >
                  <div
                    style={{
                      display: "inline-block",
                      alignSelf: "flex-start",
                      fontFamily: isFounder ? "var(--font-script)" : "inherit",
                      fontSize: isFounder ? 20 : 10,
                      fontWeight: isFounder ? 400 : 800,
                      letterSpacing: isFounder ? -0.5 : 1,
                      textTransform: isFounder ? "none" : "uppercase",
                      padding: "5px 12px",
                      borderRadius: 100,
                      marginBottom: 14,
                      background: isFounder ? "white" : "oklch(52% 0.19 25)",
                      color: isFounder ? "oklch(40% 0.16 20)" : "white",
                    }}
                  >
                    {t(`tiers.${tierId}.label`)}
                  </div>
                  <div style={{ fontSize: isFounder ? 44 : 32, fontWeight: 800, lineHeight: 1 }}>
                    {formatMxn(tier.priceMxn)}
                  </div>
                  {isFounder && (
                    <div style={{ fontSize: 12, marginTop: 10, opacity: 0.9 }}>
                      {t("tiers.founder.note")}
                    </div>
                  )}
                  <div style={{ fontSize: 12, marginTop: isFounder ? 4 : 10, opacity: 0.7 }}>
                    {t(`tiers.${tierId}.validity`)}
                  </div>
                  <a
                    href={TICKET_URL}
                    target="_blank"
                    rel="noopener"
                    className="tf-btn tf-btn-fill-aqua"
                    style={{
                      marginTop: 24,
                      textAlign: "center",
                      textDecoration: "none",
                      padding: 14,
                      borderRadius: 100,
                      fontWeight: 800,
                      background: isFounder ? "white" : "oklch(98% 0.005 90 / 0.1)",
                      color: isFounder ? "oklch(40% 0.16 20)" : "oklch(98% 0.005 90)",
                      border: isFounder ? "none" : "1px solid oklch(98% 0.005 90 / 0.3)",
                    }}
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
              background: "oklch(98% 0.005 90 / 0.14)",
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
              background: "oklch(98% 0.005 90 / 0.14)",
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

        <p
          style={{
            textAlign: "center",
            marginTop: 32,
            fontSize: 13,
            fontWeight: 700,
            color: "oklch(75% 0.17 25)",
          }}
        >
          {t("savingsNote", { amount: formatMxn(savings) })}
        </p>
      </div>
    </section>
  );
}
