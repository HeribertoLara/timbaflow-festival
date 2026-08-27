"use client";

import { useEffect, useRef, useState } from "react";
import { useTranslations } from "next-intl";
import { getActiveFullPassTier } from "@/lib/data";
import { buildContactMessage, buildWhatsAppUrl, type ContactMode } from "@/lib/whatsapp";
import styles from "./ContactModal.module.css";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

type Errors = Partial<Record<"name" | "email" | "ticketQuantity" | "form", string>>;

type FormState = {
  name: string;
  email: string;
  phone: string;
  ticketQuantity: string;
  message: string;
  company: string;
};

const INITIAL_FIELDS: FormState = {
  name: "",
  email: "",
  phone: "",
  ticketQuantity: "",
  message: "",
  company: "",
};

export default function ContactModal({ open, onClose }: { open: boolean; onClose: () => void }) {
  const t = useTranslations("contact");
  const tTiers = useTranslations("tickets");
  const nameRef = useRef<HTMLInputElement>(null);

  const [mode, setMode] = useState<ContactMode>("info");
  const [fields, setFields] = useState(INITIAL_FIELDS);
  const [errors, setErrors] = useState<Errors>({});

  useEffect(() => {
    if (!open) return;
    nameRef.current?.focus();

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  const setField = (key: keyof typeof fields) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
    setFields((prev) => ({ ...prev, [key]: e.target.value }));

  const switchMode = (next: ContactMode) => {
    setMode(next);
    setErrors({});
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (fields.company.trim()) {
      setErrors({ form: t("errors.form") });
      return;
    }

    const errs: Errors = {};
    if (fields.name.trim().length < 2) errs.name = t("errors.name");
    if (fields.email.trim() && !EMAIL_RE.test(fields.email.trim())) errs.email = t("errors.email");
    if (mode === "tickets" && fields.ticketQuantity.trim()) {
      const qty = Number(fields.ticketQuantity);
      if (!Number.isInteger(qty) || qty < 1 || qty > 20) errs.ticketQuantity = t("errors.ticketQuantity");
    }
    if (Object.keys(errs).length > 0) {
      setErrors(errs);
      return;
    }

    const defaultMessage = mode === "tickets" ? t("ticketsDefaultMessage") : t("defaultMessage");
    const activeTier = getActiveFullPassTier();

    const message = buildContactMessage(
      mode,
      { ...fields, message: fields.message.trim() || defaultMessage },
      t.raw("messageTemplate"),
      tTiers(`tiers.${activeTier.id}.label`)
    );

    window.open(buildWhatsAppUrl(message), "_blank", "noopener,noreferrer");
    onClose();
    setFields(INITIAL_FIELDS);
  };

  return (
    <div className={styles.overlay} onClick={onClose}>
      <div
        role="dialog"
        aria-modal="true"
        aria-label={t("heading")}
        className={styles.panel}
        onClick={(e) => e.stopPropagation()}
      >
        <button onClick={onClose} aria-label={t("closeAriaLabel")} className={styles.closeBtn}>
          ×
        </button>

        <div className={styles.eyebrow}>{t("eyebrow")}</div>
        <h2 className={styles.heading}>{t("heading")}</h2>
        <p className={styles.subtext}>{t("subtext")}</p>

        <div className={styles.modeToggle}>
          <button
            type="button"
            onClick={() => switchMode("info")}
            className={`${styles.modeBtn} ${mode === "info" ? styles.modeBtnActive : ""}`}
          >
            {t("modeInfo")}
          </button>
          <button
            type="button"
            onClick={() => switchMode("tickets")}
            className={`${styles.modeBtn} ${mode === "tickets" ? styles.modeBtnActive : ""}`}
          >
            {t("modeTickets")}
          </button>
        </div>

        <form onSubmit={handleSubmit} noValidate className={styles.form}>
          <div className={styles.field}>
            <label className={styles.label}>{t("name")}</label>
            <input
              ref={nameRef}
              type="text"
              value={fields.name}
              onChange={setField("name")}
              maxLength={100}
              placeholder={t("namePlaceholder")}
              className={`${styles.input} ${errors.name ? styles.inputError : ""}`}
            />
            {errors.name && <span className={styles.errorText}>{errors.name}</span>}
          </div>

          <div className={styles.fieldRow}>
            <div className={styles.field}>
              <label className={styles.label}>{t("email")}</label>
              <input
                type="email"
                value={fields.email}
                onChange={setField("email")}
                maxLength={100}
                placeholder={t("emailPlaceholder")}
                className={`${styles.input} ${errors.email ? styles.inputError : ""}`}
              />
              {errors.email && <span className={styles.errorText}>{errors.email}</span>}
            </div>
            <div className={styles.field}>
              <label className={styles.label}>{t("phone")}</label>
              <input
                type="tel"
                value={fields.phone}
                onChange={setField("phone")}
                maxLength={20}
                placeholder={t("phonePlaceholder")}
                className={styles.input}
              />
            </div>
          </div>

          {mode === "tickets" && (
            <div className={styles.field}>
              <label className={styles.label}>{t("ticketQuantity")}</label>
              <input
                type="number"
                value={fields.ticketQuantity}
                onChange={setField("ticketQuantity")}
                min={1}
                max={20}
                placeholder={t("ticketQuantityPlaceholder")}
                className={`${styles.input} ${errors.ticketQuantity ? styles.inputError : ""}`}
              />
              {errors.ticketQuantity && <span className={styles.errorText}>{errors.ticketQuantity}</span>}
            </div>
          )}

          <div className={styles.field}>
            <label className={styles.label}>{t("message")}</label>
            <textarea
              value={fields.message}
              onChange={setField("message")}
              maxLength={500}
              rows={3}
              placeholder={mode === "tickets" ? t("ticketsMessagePlaceholder") : t("messagePlaceholder")}
              className={`${styles.input} ${styles.textarea}`}
            />
          </div>

          <div className={styles.honeypot} aria-hidden="true">
            <label htmlFor="contact-company">{t("honeypotLabel")}</label>
            <input
              id="contact-company"
              type="text"
              value={fields.company}
              onChange={setField("company")}
              tabIndex={-1}
              autoComplete="off"
            />
          </div>

          {errors.form && <p className={styles.formError}>{errors.form}</p>}

          <button type="submit" className={`${styles.submitBtn} tf-btn tf-btn-fill-aqua`}>
            {t("submit")}
          </button>
        </form>
      </div>
    </div>
  );
}
