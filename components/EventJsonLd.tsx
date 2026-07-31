import { getTranslations } from "next-intl/server";
import { ARTISTS, FULL_PASS_TIERS, THE_PALM_COORDS, TICKET_URL } from "@/lib/data";
import { SITE_URL } from "@/lib/site";

export default async function EventJsonLd({ locale }: { locale: string }) {
  const t = await getTranslations({ locale, namespace: "metadata" });
  const lowestPrice = Math.min(...FULL_PASS_TIERS.map((tier) => tier.priceMxn));
  const pageUrl = locale === "es" ? `${SITE_URL}/` : `${SITE_URL}/en`;

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Event",
    name: t("title"),
    description: t("description"),
    startDate: "2026-12-04",
    endDate: "2026-12-07",
    eventAttendanceMode: "https://schema.org/OfflineEventAttendanceMode",
    eventStatus: "https://schema.org/EventScheduled",
    url: pageUrl,
    image: [`${SITE_URL}/opengraph-image`],
    location: {
      "@type": "Place",
      name: "Hotel Sede The Palm",
      address: {
        "@type": "PostalAddress",
        addressLocality: "Playa del Carmen",
        addressRegion: "Quintana Roo",
        addressCountry: "MX",
      },
      geo: {
        "@type": "GeoCoordinates",
        latitude: THE_PALM_COORDS.lat,
        longitude: THE_PALM_COORDS.lng,
      },
    },
    performer: ARTISTS.map((artist) => ({
      "@type": "PerformingGroup",
      name: artist.name,
    })),
    offers: {
      "@type": "Offer",
      url: TICKET_URL,
      price: String(lowestPrice),
      priceCurrency: "MXN",
      availability: "https://schema.org/InStock",
    },
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
    />
  );
}
