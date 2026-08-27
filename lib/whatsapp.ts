import { WHATSAPP_NUMBER, getActiveFullPassTier } from "./data";
import { formatMxn, interpolate } from "./format";

export type ContactMode = "info" | "tickets";

export type ContactFields = {
  name: string;
  email?: string;
  phone?: string;
  ticketQuantity?: string;
  message?: string;
};

type MessageTemplates = {
  info: string;
  tickets: string;
};

export function buildContactMessage(
  mode: ContactMode,
  fields: ContactFields,
  templates: MessageTemplates,
  tierLabel: string
): string {
  if (mode === "tickets") {
    const tier = getActiveFullPassTier();
    return interpolate(templates.tickets, {
      name: fields.name,
      email: fields.email ?? "",
      phone: fields.phone ?? "",
      quantity: fields.ticketQuantity ?? "",
      tierLabel,
      tierPrice: formatMxn(tier.priceMxn),
      message: fields.message ?? "",
    });
  }

  return interpolate(templates.info, {
    name: fields.name,
    email: fields.email ?? "",
    phone: fields.phone ?? "",
    message: fields.message ?? "",
  });
}

export function buildWhatsAppUrl(message: string): string {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}
