"use client";

import { useState } from "react";

const LINKS = [
  { href: "#lineup", label: "Lineup" },
  { href: "#horario", label: "Horario / Schedule" },
  { href: "#boletos", label: "Boletos / Tickets" },
  { href: "#ubicacion", label: "Ubicación / Location" },
];

export default function Nav() {
  const [menuOpen, setMenuOpen] = useState(false);
  const toggleMenu = () => setMenuOpen((open) => !open);

  return (
    <>
      <nav
        style={{
          position: "fixed",
          top: 0,
          left: 0,
          right: 0,
          zIndex: 50,
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          padding: "20px clamp(20px,5vw,64px)",
          background:
            "linear-gradient(180deg, oklch(18% 0.03 250 / 0.85), transparent)",
          backdropFilter: "blur(6px)",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/uploads/tf-logo-white.png"
            alt="Timba Flow"
            style={{ height: 44, width: "auto", objectFit: "contain" }}
          />
        </div>

        <div
          data-nav-links="1"
          style={{
            display: "flex",
            gap: 28,
            fontSize: 13,
            letterSpacing: 1,
            textTransform: "uppercase",
            fontWeight: 600,
          }}
        >
          {LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              style={{ color: "oklch(98% 0.005 90)", textDecoration: "none" }}
            >
              {link.label}
            </a>
          ))}
        </div>

        <button
          onClick={toggleMenu}
          aria-label="Menú"
          data-nav-burger="1"
          style={{
            display: "none",
            flexDirection: "column",
            gap: 5,
            background: "none",
            border: "none",
            cursor: "pointer",
            padding: 8,
          }}
        >
          <span
            style={{
              width: 24,
              height: 2,
              background: "oklch(98% 0.005 90)",
              display: "block",
            }}
          />
          <span
            style={{
              width: 24,
              height: 2,
              background: "oklch(98% 0.005 90)",
              display: "block",
            }}
          />
          <span
            style={{
              width: 24,
              height: 2,
              background: "oklch(98% 0.005 90)",
              display: "block",
            }}
          />
        </button>
      </nav>

      {menuOpen && (
        <div
          style={{
            position: "fixed",
            inset: 0,
            zIndex: 49,
            background: "oklch(15% 0.03 250 / 0.98)",
            backdropFilter: "blur(8px)",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            gap: 32,
          }}
        >
          {LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={toggleMenu}
              style={{
                color: "oklch(98% 0.005 90)",
                textDecoration: "none",
                fontSize: 22,
                letterSpacing: 1,
                fontWeight: 700,
              }}
            >
              {link.label}
            </a>
          ))}
          <button
            onClick={toggleMenu}
            aria-label="Cerrar"
            style={{
              position: "absolute",
              top: 26,
              right: 24,
              background: "none",
              border: "none",
              color: "oklch(98% 0.005 90)",
              fontSize: 30,
              cursor: "pointer",
            }}
          >
            ×
          </button>
        </div>
      )}
    </>
  );
}
