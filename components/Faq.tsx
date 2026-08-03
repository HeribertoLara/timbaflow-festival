"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";
import { FULL_PASS_TIERS } from "@/lib/data";
import { formatMxn, interpolate } from "@/lib/format";
import { useReveal, revealStyle } from "./useReveal";
import reveal from "./reveal.module.css";
import styles from "./Faq.module.css";

type FaqEntry = { q: string; a: string };

const priceValues = {
  founderPrice: formatMxn(FULL_PASS_TIERS[0].priceMxn),
  presale1Price: formatMxn(FULL_PASS_TIERS[1].priceMxn),
  presale2Price: formatMxn(FULL_PASS_TIERS[2].priceMxn),
  presale3Price: formatMxn(FULL_PASS_TIERS[3].priceMxn),
};

export default function Faq() {
  const t = useTranslations("faq");
  const items = t.raw("items") as FaqEntry[];
  const { ref, revealed } = useReveal<HTMLElement>();
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <section ref={ref} className={`${styles.section} ${reveal.reveal}`} style={revealStyle(revealed)}>
      <div className={styles.headerBlock}>
        <div className={styles.eyebrow}>{t("eyebrow")}</div>
        <h2 className={styles.heading}>{t("heading")}</h2>
      </div>
      <div className={styles.list}>
        {items.map((item, i) => {
          const open = openIndex === i;
          return (
            <div key={item.q} className={styles.item}>
              <div onClick={() => setOpenIndex(open ? null : i)} className={styles.itemHeader}>
                <span>{item.q}</span>
                <span className={styles.itemToggleGlyph}>{open ? "–" : "+"}</span>
              </div>
              {open && <div className={styles.itemBody}>{interpolate(item.a, priceValues)}</div>}
            </div>
          );
        })}
      </div>
    </section>
  );
}
