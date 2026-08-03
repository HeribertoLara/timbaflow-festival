import { getTranslations } from "next-intl/server";
import { TICKET_URL } from "@/lib/data";
import styles from "./Hero.module.css";

const TITLE_TOP = "TIMBA FLOW".split("");
const TITLE_BOTTOM = "CUBAN FESTIVAL".split("");

function TitlePath({
  id,
  letters,
  startDelay,
  letterGap,
  variant,
}: {
  id: string;
  letters: string[];
  startDelay: number;
  letterGap: number;
  variant: "top" | "bottom";
}) {
  return (
    <text className={variant === "top" ? styles.ringTextTop : styles.ringTextBottom}>
      <textPath href={`#${id}`} startOffset="50%" textAnchor="middle">
        {letters.map((letter, i) => (
          <tspan
            key={i}
            className={styles.letter}
            style={
              {
                "--tf-letter-duration": `${letter === " " ? 0 : 0.7}s`,
                "--tf-letter-delay": `${startDelay + i * letterGap}s`,
              } as React.CSSProperties
            }
          >
            {letter}
          </tspan>
        ))}
      </textPath>
    </text>
  );
}

export default async function Hero() {
  const t = await getTranslations("hero");

  return (
    <section className={styles.section}>
      <video src="/uploads/download.mp4" autoPlay muted loop playsInline className={styles.video} />
      <div className={styles.gradientOverlay} />
      <div className={styles.blobTop} />
      <div className={styles.blobBottom} />

      <div className={styles.ringWrapper}>
        <svg viewBox="0 0 300 300" className={styles.ringSvg}>
          <defs>
            <path id="tf-ring-top" d="M 40,150 A 110,110 0 0 1 260,150" />
            <path id="tf-ring-bottom" d="M 40,150 A 110,110 0 0 0 260,150" />
          </defs>
          <TitlePath
            id="tf-ring-top"
            letters={TITLE_TOP}
            startDelay={0.05}
            letterGap={0.06}
            variant="top"
          />
          <TitlePath
            id="tf-ring-bottom"
            letters={TITLE_BOTTOM}
            startDelay={0.7}
            letterGap={0.04}
            variant="bottom"
          />
        </svg>
        <div className={styles.ripple} />
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/uploads/logo-timba-sin-letras.png" alt="Timba Flow" className={styles.logo} />
      </div>

      <p className={styles.subtitle}>{t("subtitle")}</p>

      <div className={styles.badgeRow}>
        <div className={styles.badge}>{t("dates")}</div>
        <div className={styles.badge}>{t("venue")}</div>
      </div>

      <a
        href={TICKET_URL}
        target="_blank"
        rel="noopener"
        className={`${styles.cta} tf-btn tf-btn-fill-aqua`}
      >
        {t("cta")}
      </a>

      <div className={styles.scrollArrow}>↓</div>
    </section>
  );
}
