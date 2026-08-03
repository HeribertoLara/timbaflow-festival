import { getTranslations } from "next-intl/server";
import { TICKET_URL } from "@/lib/data";
import styles from "./Footer.module.css";

export default async function Footer() {
  const t = await getTranslations("footer");

  return (
    <footer className={styles.footer}>
      <div className={styles.brand}>{t("brand")}</div>
      <div className={styles.handle}>{t("handle")}</div>
      <a
        href={TICKET_URL}
        target="_blank"
        rel="noopener"
        className={`${styles.cta} tf-btn tf-btn-fill-aqua`}
      >
        {t("cta")}
      </a>
    </footer>
  );
}
