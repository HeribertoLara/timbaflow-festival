export type Artist = {
  name: string;
  isGroup: boolean;
  img: string;
  pos: string;
  instagram?: string;
};

export const ARTISTS: Artist[] = [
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
];

export const TICKET_URL = "https://mpago.li/1GmBVNU";

export type ScheduleDay = {
  day: string;
  img: string;
  mapsUrl?: string;
};

export const CACHE_COORDS = { lat: 20.631024, lng: -87.075857 };
export const THE_PALM_COORDS = { lat: 20.626217, lng: -87.078045 };

const CACHE_MAPS_URL = `https://www.google.com/maps/search/?api=1&query=${CACHE_COORDS.lat}%2C${CACHE_COORDS.lng}`;
const THE_PALM_MAPS_URL = `https://www.google.com/maps/search/?api=1&query=${THE_PALM_COORDS.lat}%2C${THE_PALM_COORDS.lng}`;

export const THE_PALM_EMBED_SRC =
  "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d7468.129541839497!2d-87.0780454533658!3d20.626216552466726!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x8f4e433a96cbeb3d%3A0xab28630a8e2deabd!2sThe%20Palm%20at%20Playa!5e0!3m2!1ses-419!2smx!4v1785213146775!5m2!1ses-419!2smx";

export const SCHEDULE_DAYS: ScheduleDay[] = [
  { day: "04", img: "/uploads/cahe1.webp", mapsUrl: CACHE_MAPS_URL },
  { day: "05", img: "/uploads/the-palm.jpg", mapsUrl: THE_PALM_MAPS_URL },
  { day: "06", img: "/uploads/the-palm.jpg", mapsUrl: THE_PALM_MAPS_URL },
  { day: "07", img: "/uploads/catamaran.jpg" },
];

export type FullPassTier = {
  id: "founder" | "presale1" | "presale2" | "presale3";
  priceMxn: number;
};

export const FULL_PASS_TIERS: FullPassTier[] = [
  { id: "founder", priceMxn: 2499 },
  { id: "presale1", priceMxn: 2799 },
  { id: "presale2", priceMxn: 3099 },
  { id: "presale3", priceMxn: 3399 },
];

export const TICKETS_BG_IMG = "/uploads/bg-escoge-tu-pase.jpg";
