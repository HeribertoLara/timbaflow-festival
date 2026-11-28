export type Artist = {
  name: string;
  isGroup: boolean;
  img: string;
  pos: string;
  instagram?: string;
  /** Pre-designed flyer with its own baked-in typography — card renders the image only, no name/role overlay. */
  flyer?: boolean;
};

export const ARTISTS: Artist[] = [
  {
    name: "TIMBA FLOW CUBAN FESTIVAL",
    isGroup: true,
    img: "/uploads/flyer-general.png",
    pos: "center top",
    flyer: true,
  },
  {
    name: "PAOLO SUÁREZ & JAISON RODRÍGUEZ",
    isGroup: true,
    img: "/uploads/paolo-jaison-flyer.png",
    pos: "center top",
    flyer: true,
  },
  {
    name: "ERIK LÓPEZ",
    isGroup: false,
    img: "/uploads/Erik_Lopez_web.jpg",
    pos: "center 22%",
    instagram: "ericklopzz6",
  },
  {
    name: "MIJAEL BUENO",
    isGroup: false,
    img: "/uploads/Mijael_Bueno_web.jpg",
    pos: "center 20%",
  },
  {
    name: "RACIEL BATISTA",
    isGroup: false,
    img: "/uploads/Raciel_Batista_web.jpg",
    pos: "center 18%",
  },
  {
    name: "PAOLO SUÁREZ",
    isGroup: false,
    img: "/uploads/Paolo_Suarez_web.jpg",
    pos: "center 18%",
    instagram: "paolosuarez_96",
  },
  {
    name: "ALEXIS & MARLY",
    isGroup: true,
    img: "/uploads/alexis-marly.png",
    pos: "center 15%",
  },
  {
    name: "JOSEPH & SAJÍA",
    isGroup: true,
    img: "/uploads/joseph-sajia.png",
    pos: "center 15%",
  },
  {
    name: "VJ EL INDIO",
    isGroup: false,
    img: "/uploads/vj-el-indio.png",
    pos: "center 20%",
    instagram: "vj_elindio",
  },
  {
    name: "JAISON RODRÍGUEZ",
    isGroup: false,
    img: "/uploads/jaison-rodriguez.png",
    pos: "center 20%",
    instagram: "jaiisonn",
  },
  {
    name: "ALEIDA",
    isGroup: false,
    img: "/uploads/aleida.png",
    pos: "center 20%",
    instagram: "aleidadelaserna",
  },
  {
    name: "YUSNIER CASTELLANOS",
    isGroup: false,
    img: "/uploads/yusnier-castellanos.png",
    pos: "center 18%",
  },
  {
    name: "DJ EL DE LA YUNFA",
    isGroup: false,
    img: "/uploads/dj-el-de-la-yunfa-flyer.png",
    pos: "center top",
    flyer: true,
  },
  {
    name: "PATRI & GIO",
    isGroup: true,
    img: "/uploads/patri-gio-flyer.png",
    pos: "center top",
    flyer: true,
  },
  {
    name: "BARTOSZ DANCE MESSENGERS",
    isGroup: true,
    img: "/uploads/bartosz-dance-messengers-flyer.png",
    pos: "center top",
    flyer: true,
  },
  {
    name: "DJ ONE",
    isGroup: false,
    img: "/uploads/dj-one-flyer.png",
    pos: "center top",
    flyer: true,
  },
  {
    name: "ERNESTO LÓPEZ",
    isGroup: false,
    img: "/uploads/ernesto-lopez-flyer.png",
    pos: "center top",
    flyer: true,
  },
  {
    name: "ZAINÉ ROSABAL",
    isGroup: false,
    img: "/uploads/zaine-rosabal-flyer.png",
    pos: "center top",
    flyer: true,
  },
];

export const TICKET_URL = "https://mpago.la/1uLizEo";

// TODO: reemplazar con el número real de WhatsApp del negocio antes de publicar (formato: código de país + número, sin signos).
export const WHATSAPP_NUMBER = "521XXXXXXXXXX";

export type ScheduleDay = {
  /** Unique per card — used as the translation key so two cards can share the same calendar `day`. */
  id: string;
  day: string;
  img: string;
  mapsUrl?: string;
};

/** Hotel sede: Hotel Indigo Playa del Carmen (1a Av. Norte 300, Col. Gonzalo Guerrero). Coordenadas aproximadas, solo para JSON-LD. */
export const VENUE = {
  name: "Hotel Indigo Playa del Carmen",
  streetAddress: "1a Avenida Norte 300, Col. Gonzalo Guerrero",
  postalCode: "77720",
  coords: { lat: 20.632, lng: -87.068 },
};

const VENUE_QUERY = encodeURIComponent("Hotel Indigo Playa del Carmen");

export const VENUE_MAPS_URL = `https://www.google.com/maps/search/?api=1&query=${VENUE_QUERY}`;

export const VENUE_EMBED_SRC = "https://www.google.com/maps/embed?origin=mfe&pb=!1m2!2m1!1sHotel+Indigo+Playa+del+Carmen";

export const HOTEL_FLYER_IMG = "/uploads/flyer-hotel-indigo.jpg";

export const SCHEDULE_DAYS: ScheduleDay[] = [
  { id: "04", day: "04", img: "/uploads/bg-escoge-tu-pase.jpg", mapsUrl: VENUE_MAPS_URL },
  { id: "05", day: "05", img: "/uploads/rumba-abierta.jpg", mapsUrl: VENUE_MAPS_URL },
  { id: "06", day: "06", img: "/uploads/salsa-show.jpg", mapsUrl: VENUE_MAPS_URL },
  { id: "06-color-party", day: "06", img: "/uploads/color-party.webp", mapsUrl: VENUE_MAPS_URL },
  { id: "07", day: "07", img: "/uploads/catamaran.jpg" },
];

export type FullPassTier = {
  id: "founder" | "presale1" | "presale2" | "presale3";
  priceMxn: number;
  /** ISO "YYYY-MM-DD", America/Cancun, inclusive. */
  startDate: string;
  /** ISO "YYYY-MM-DD", America/Cancun, inclusive. */
  endDate: string;
};

export const FULL_PASS_TIERS: FullPassTier[] = [
  { id: "founder", priceMxn: 2499, startDate: "2026-01-01", endDate: "2026-08-26" },
  { id: "presale1", priceMxn: 2799, startDate: "2026-08-27", endDate: "2026-09-30" },
  { id: "presale2", priceMxn: 3099, startDate: "2026-10-01", endDate: "2026-10-31" },
  { id: "presale3", priceMxn: 3399, startDate: "2026-11-01", endDate: "2026-12-04" },
];

export function getCancunDateString(date: Date = new Date()): string {
  return new Intl.DateTimeFormat("en-CA", {
    timeZone: "America/Cancun",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).format(date);
}

export function getActiveFullPassTier(date: Date = new Date()): FullPassTier {
  const today = getCancunDateString(date);

  const current = FULL_PASS_TIERS.find((tier) => today >= tier.startDate && today <= tier.endDate);
  if (current) return current;

  if (today < FULL_PASS_TIERS[0].startDate) return FULL_PASS_TIERS[0];

  let fallback = FULL_PASS_TIERS[FULL_PASS_TIERS.length - 1];
  for (const tier of FULL_PASS_TIERS) {
    if (tier.startDate <= today) fallback = tier;
  }
  return fallback;
}

export const TICKETS_BG_IMG = "/uploads/flyer-precios-finales.jpg";

/** Lowest ticket price on the "Precios Finales" flyer (Social Domingo). */
export const LOWEST_TICKET_PRICE_MXN = 290;
