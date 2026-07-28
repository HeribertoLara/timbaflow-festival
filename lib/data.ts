export type Artist = {
  name: string;
  role: string;
  img: string;
  pos: string;
};

export const ARTISTS: Artist[] = [
  {
    name: "ERIK LÓPEZ",
    role: "Artista Confirmado / Confirmed Artist",
    img: "/uploads/Erik_Lopez_web.jpg",
    pos: "center 22%",
  },
  {
    name: "MIJAEL BUENO",
    role: "Artista Confirmado / Confirmed Artist",
    img: "/uploads/Mijael_Bueno_web.jpg",
    pos: "center 20%",
  },
  {
    name: "RACIEL BATISTA",
    role: "Artista Confirmado / Confirmed Artist",
    img: "/uploads/Raciel_Batista_web.jpg",
    pos: "center 18%",
  },
  {
    name: "PAOLO SUÁREZ",
    role: "Artista Confirmado / Confirmed Artist",
    img: "/uploads/Paolo_Suarez_web.jpg",
    pos: "center 18%",
  },
  {
    name: "ALEXIS & MARLY",
    role: "Artistas Confirmados / Confirmed Artists",
    img: "/uploads/alexis-marly.png",
    pos: "center 15%",
  },
  {
    name: "JOSEPH & SAJÍA",
    role: "Artistas Confirmados / Confirmed Artists",
    img: "/uploads/joseph-sajia.png",
    pos: "center 15%",
  },
  {
    name: "VJ EL INDIO",
    role: "Artista Confirmado / Confirmed Artist",
    img: "/uploads/vj-el-indio.png",
    pos: "center 20%",
  },
  {
    name: "JAISON RODRÍGUEZ",
    role: "Artista Confirmado / Confirmed Artist",
    img: "/uploads/jaison-rodriguez.png",
    pos: "center 20%",
  },
  {
    name: "ALEIDA",
    role: "Artista Confirmada / Confirmed Artist",
    img: "/uploads/aleida.png",
    pos: "center 20%",
  },
  {
    name: "YUSNIER CASTELLANOS",
    role: "Artista Confirmado / Confirmed Artist",
    img: "/uploads/yusnier-castellanos.png",
    pos: "center 18%",
  },
];

export type FaqEntry = {
  q: string;
  a: string;
};

export const FAQ_ITEMS: FaqEntry[] = [
  {
    q: "Es exclusivamente salsa cubana / Is this Cuban salsa specifically?",
    a: "Sí. Timba Flow está dedicado a la timba y salsa cubana: clases, shows en vivo y fiesta social con artistas de la isla. / Yes. Timba Flow is dedicated to Cuban timba and salsa — workshops, live shows and social dancing with island artists.",
  },
  {
    q: "¿Necesito pareja para los talleres? / Do I need a partner for workshops?",
    a: "No es necesario, hacemos rotación de parejas en todas las clases. / Not required — we rotate partners in every class.",
  },
  {
    q: "¿Cómo compro mi boleto? / How do I buy a ticket?",
    a: 'Usa el botón "Compra tu boleto" en cualquier parte de la página, te lleva directo a Mercado Pago. / Use the "Get tickets" button anywhere on the page — it takes you straight to Mercado Pago.',
  },
  {
    q: "¿El hotel sede tiene paquetes de hospedaje? / Does the host hotel offer stay packages?",
    a: "Sí, el Pase Completo incluye hospedaje y traslados en The Palm. / Yes, the Full Weekend Pass includes accommodation and transfers at The Palm.",
  },
  {
    q: "¿Hay política de reembolso? / What is the refund policy?",
    a: "Los detalles de reembolso se publicarán próximamente junto con los precios oficiales. / Refund details will be published soon alongside official pricing.",
  },
];

export const TICKET_URL = "https://mpago.li/1GmBVNU";

export type ScheduleDay = {
  day: string;
  dateLabel: string;
  titleEs: string;
  titleEn: string;
  descEs: string;
  descEn: string;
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
  {
    day: "04",
    dateLabel: "4 DIC",
    titleEs: "Bienvenida",
    titleEn: "Welcome Day",
    descEs: "Registro, check-in y social de bienvenida en Hotel Boutique Caché.",
    descEn: "Registration, check-in and welcome social at Hotel Boutique Caché.",
    img: "/uploads/cahe1.webp",
    mapsUrl: CACHE_MAPS_URL,
  },
  {
    day: "05",
    dateLabel: "5 DIC",
    titleEs: "Workshops",
    titleEn: "Workshops",
    descEs: "Clases de timba y son en el hotel sede The Palm.",
    descEn: "Timba and son dance workshops at host hotel The Palm.",
    img: "/uploads/the-palm.jpg",
    mapsUrl: THE_PALM_MAPS_URL,
  },
  {
    day: "06",
    dateLabel: "6 DIC",
    titleEs: "Shows en Vivo",
    titleEn: "Live Shows",
    descEs: "Presentaciones en vivo en el hotel sede The Palm.",
    descEn: "Live performances at host hotel The Palm.",
    img: "/uploads/the-palm.jpg",
    mapsUrl: THE_PALM_MAPS_URL,
  },
  {
    day: "07",
    dateLabel: "7 DIC",
    titleEs: "Fiesta Frente al Mar",
    titleEn: "Beach Party",
    descEs: "Fiesta de clausura en catamarán. Ubicación exacta por confirmar.",
    descEn: "Closing catamaran party. Exact location to be confirmed.",
    img: "/uploads/catamaran.jpg",
  },
];
