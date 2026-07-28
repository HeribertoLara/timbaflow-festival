"use client";

import { useState } from "react";
import { SCHEDULE_DAYS } from "@/lib/data";
import { useReveal, revealStyle } from "./useReveal";

export default function Schedule() {
  const { ref, revealed } = useReveal<HTMLElement>();
  const [openDays, setOpenDays] = useState<Record<string, boolean>>({});

  return (
    <section
      id="horario"
      ref={ref}
      style={{
        ...revealStyle(revealed),
        padding: "120px 24px",
        background: "linear-gradient(180deg, oklch(15% 0.03 250), oklch(22% 0.06 240))",
      }}
    >
      <div style={{ textAlign: "center", marginBottom: 56 }}>
        <div
          style={{
            fontSize: 12,
            letterSpacing: 4,
            textTransform: "uppercase",
            fontWeight: 700,
            color: "oklch(70% 0.13 220)",
            marginBottom: 16,
          }}
        >
          Programa / Schedule
        </div>
        <h2
          style={{
            fontFamily: "var(--font-title)",
            fontWeight: 700,
            fontSize: "clamp(36px,6vw,64px)",
            letterSpacing: 1,
            margin: 0,
          }}
        >
          4 DÍAS DE FIESTA
        </h2>
        <div style={{ fontSize: 14, opacity: 0.65, marginTop: 10 }}>4 Days of Celebration</div>
      </div>

      <div
        style={{
          maxWidth: 1200,
          margin: "0 auto",
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit,minmax(260px,1fr))",
          gap: 28,
        }}
      >
        {SCHEDULE_DAYS.map((day) => {
          const open = !!openDays[day.day];
          return (
            <div
              key={day.day}
              onClick={() => setOpenDays((s) => ({ ...s, [day.day]: !s[day.day] }))}
              className="tf-day-card"
              style={{
                position: "relative",
                borderRadius: 22,
                overflow: "hidden",
                aspectRatio: open ? "3/4.4" : "3/4",
                cursor: "pointer",
                background: "oklch(25% 0.03 250)",
                boxShadow: "0 10px 30px oklch(0% 0 0 / 0.25)",
              }}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={day.img}
                alt={`${day.titleEs} — ${day.dateLabel}`}
                style={{
                  position: "absolute",
                  inset: 0,
                  width: "100%",
                  height: "100%",
                  objectFit: "cover",
                  filter: "saturate(1.1)",
                  transform: open ? "scale(1.08)" : "scale(1)",
                  transition: "transform 0.6s cubic-bezier(0.16,1,0.3,1)",
                }}
              />
              <div
                style={{
                  position: "absolute",
                  inset: 0,
                  background: open
                    ? "linear-gradient(180deg, oklch(15% 0.05 250 / 0.35) 0%, oklch(15% 0.05 250 / 0.97) 55%)"
                    : "linear-gradient(180deg, transparent 40%, oklch(15% 0.05 250 / 0.94) 100%)",
                  transition: "background 0.5s ease",
                }}
              />

              <div
                style={{
                  position: "absolute",
                  top: 16,
                  left: 16,
                  padding: "6px 14px",
                  borderRadius: 100,
                  border: "1.5px solid oklch(98% 0.005 90 / 0.5)",
                  backdropFilter: "blur(4px)",
                  background: "oklch(15% 0.05 250 / 0.3)",
                  fontSize: 11,
                  fontWeight: 800,
                  letterSpacing: 1,
                }}
              >
                {day.dateLabel}
              </div>

              <div style={{ position: "absolute", left: 20, right: 20, bottom: 20 }}>
                <div
                  style={{
                    fontSize: 10,
                    letterSpacing: 2,
                    textTransform: "uppercase",
                    color: "oklch(75% 0.17 25)",
                    fontWeight: 700,
                    marginBottom: 6,
                  }}
                >
                  Día {day.day}
                </div>
                <div
                  style={{
                    fontFamily: "var(--font-title)",
                    fontWeight: 700,
                    fontSize: 22,
                    letterSpacing: 0.5,
                    lineHeight: 1.15,
                  }}
                >
                  {day.titleEs}
                  <span style={{ display: "block", fontSize: 13, fontWeight: 500, opacity: 0.65 }}>
                    {day.titleEn}
                  </span>
                </div>

                <div
                  style={{
                    maxHeight: open ? 220 : 0,
                    opacity: open ? 1 : 0,
                    overflow: "hidden",
                    transition: "max-height 0.5s ease, opacity 0.4s ease",
                  }}
                >
                  <p style={{ fontSize: 13.5, lineHeight: 1.6, marginTop: 14, color: "oklch(90% 0.01 90)" }}>
                    {day.descEs}
                  </p>
                  <p style={{ fontSize: 12, lineHeight: 1.5, opacity: 0.65, marginTop: 6 }}>
                    {day.descEn}
                  </p>
                  {day.mapsUrl && (
                    <a
                      href={day.mapsUrl}
                      target="_blank"
                      rel="noopener"
                      onClick={(e) => e.stopPropagation()}
                      style={{
                        marginTop: 14,
                        display: "inline-flex",
                        alignItems: "center",
                        gap: 6,
                        fontSize: 12,
                        fontWeight: 700,
                        letterSpacing: 0.5,
                        color: "oklch(98% 0.005 90)",
                        textDecoration: "none",
                        border: "1.5px solid oklch(98% 0.005 90 / 0.4)",
                        borderRadius: 100,
                        padding: "8px 16px",
                      }}
                    >
                      📍 VER EN EL MAPA / MAP
                    </a>
                  )}
                </div>

                {!open && (
                  <div style={{ fontSize: 11, opacity: 0.55, marginTop: 10, letterSpacing: 0.5 }}>
                    Toca para ver más / Tap for details
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>

      <p style={{ textAlign: "center", marginTop: 28, fontSize: 13, opacity: 0.6 }}>
        Horario detallado por confirmar / Full timetable coming soon
      </p>
    </section>
  );
}
