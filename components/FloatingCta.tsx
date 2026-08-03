import { getTranslations } from "next-intl/server";
import { TICKET_URL } from "@/lib/data";
import styles from "./FloatingCta.module.css";

export default async function FloatingCta() {
  const t = await getTranslations("floatingCta");

  return (
    <a
      href={TICKET_URL}
      target="_blank"
      rel="noopener"
      className={`${styles.cta} tf-btn tf-btn-fill-aqua`}
    >
      <span>🎟️</span>
      <span className={styles.textStack}>
        <span>{t("line1")}</span>
        <span className={styles.textLine2}>{t("line2")}</span>
      </span>
    </a>
  );
}
