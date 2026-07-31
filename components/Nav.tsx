"use client";

import { useLocale, useTranslations } from "next-intl";
import { useState } from "react";
import { Link, usePathname } from "@/i18n/navigation";

export default function Nav() {
  const t = useTranslations("nav");
  const locale = useLocale();
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);
  const toggleMenu = () => setMenuOpen((open) => !open);

  const LINKS = [
    { href: "#lineup", label: t("lineup") },
    { href: "#horario", label: t("schedule") },
    { href: "#boletos", label: t("tickets") },
    { href: "#ubicacion", label: t("location") },
  ];

  const switcher = (size: "desktop" | "mobile") => (
    <div
      style={{
        display: "flex",
        alignItems: "center",
        gap: 2,
        border: "1.5px solid oklch(98% 0.005 90 / 0.4)",
        borderRadius: 100,
        padding: 3,
        fontSize: size === "desktop" ? 12 : 15,
        fontWeight: 700,
        letterSpacing: 0.5,
      }}
    >
      {(["es", "en"] as const).map((loc) => (
        <Link
          key={loc}
          href={pathname}
          locale={loc}
          onClick={() => size === "mobile" && setMenuOpen(false)}
          style={{
            padding: size === "desktop" ? "6px 12px" : "8px 14px",
            borderRadius: 100,
            textDecoration: "none",
            color:
              locale === loc ? "oklch(20% 0.05 25)" : "oklch(98% 0.005 90)",
            background: locale === loc ? "oklch(98% 0.005 90)" : "transparent",
          }}
        >
          {loc.toUpperCase()}
        </Link>
      ))}
    </div>
  );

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
            alignItems: "center",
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
          {switcher("desktop")}
        </div>

        <button
          onClick={toggleMenu}
          aria-label={t("menuAriaLabel")}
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
          {switcher("mobile")}
          <button
            onClick={toggleMenu}
            aria-label={t("closeAriaLabel")}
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
