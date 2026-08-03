"use client";

import { useLocale, useTranslations } from "next-intl";
import { useState } from "react";
import { Link, usePathname } from "@/i18n/navigation";
import styles from "./Nav.module.css";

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
    <div className={`${styles.switcher} ${size === "desktop" ? styles.switcherDesktop : styles.switcherMobile}`}>
      {(["es", "en"] as const).map((loc) => (
        <Link
          key={loc}
          href={pathname}
          locale={loc}
          onClick={() => size === "mobile" && setMenuOpen(false)}
          className={`${styles.localeLink} ${locale === loc ? styles.localeLinkActive : ""}`}
        >
          {loc.toUpperCase()}
        </Link>
      ))}
    </div>
  );

  return (
    <>
      <nav className={styles.nav}>
        <div className={styles.logoWrap}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/uploads/tf-logo-white.png" alt="Timba Flow" className={styles.logo} />
        </div>

        <div data-nav-links="1" className={styles.links}>
          {LINKS.map((link) => (
            <a key={link.href} href={link.href} className={styles.navLink}>
              {link.label}
            </a>
          ))}
          {switcher("desktop")}
        </div>

        <button onClick={toggleMenu} aria-label={t("menuAriaLabel")} data-nav-burger="1" className={styles.burger}>
          <span className={styles.burgerBar} />
          <span className={styles.burgerBar} />
          <span className={styles.burgerBar} />
        </button>
      </nav>

      {menuOpen && (
        <div className={styles.mobileOverlay}>
          {LINKS.map((link) => (
            <a key={link.href} href={link.href} onClick={toggleMenu} className={styles.mobileLink}>
              {link.label}
            </a>
          ))}
          {switcher("mobile")}
          <button onClick={toggleMenu} aria-label={t("closeAriaLabel")} className={styles.closeBtn}>
            ×
          </button>
        </div>
      )}
    </>
  );
}
