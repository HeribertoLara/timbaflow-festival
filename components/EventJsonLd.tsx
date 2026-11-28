import { getTranslations } from "next-intl/server";
import { ARTISTS, LOWEST_TICKET_PRICE_MXN, TICKET_URL, VENUE } from "@/lib/data";
import { SITE_URL } from "@/lib/site";

export default async function EventJsonLd({ locale }: { locale: string }) {
  const t = await getTranslations({ locale, namespace: "metadata" });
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
      name: VENUE.name,
      address: {
        "@type": "PostalAddress",
        streetAddress: VENUE.streetAddress,
        postalCode: VENUE.postalCode,
        addressLocality: "Playa del Carmen",
        addressRegion: "Quintana Roo",
        addressCountry: "MX",
      },
      geo: {
        "@type": "GeoCoordinates",
        latitude: VENUE.coords.lat,
        longitude: VENUE.coords.lng,
      },
    },
    performer: ARTISTS.map((artist) => ({
      "@type": "PerformingGroup",
      name: artist.name,
    })),
    offers: {
      "@type": "Offer",
      url: TICKET_URL,
      price: String(LOWEST_TICKET_PRICE_MXN),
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
