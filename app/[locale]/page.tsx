import { setRequestLocale } from "next-intl/server";
import EventJsonLd from "@/components/EventJsonLd";
import Nav from "@/components/Nav";
import FloatingCta from "@/components/FloatingCta";
import Hero from "@/components/Hero";
import Intro from "@/components/Intro";
import Lineup from "@/components/Lineup";
import Schedule from "@/components/Schedule";
import Tickets from "@/components/Tickets";
import LocationSection from "@/components/LocationSection";
import Faq from "@/components/Faq";
import Footer from "@/components/Footer";

export default async function Home({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);

  return (
    <div
      style={{
        fontFamily: "var(--font-body)",
        background: "oklch(18% 0.03 250)",
        color: "oklch(98% 0.005 90)",
        overflowX: "hidden",
        position: "relative",
      }}
    >
      <EventJsonLd locale={locale} />
      <Nav />
      <FloatingCta />
      <Hero />
      <div className="tf-stack">
        <div className="tf-stack-panel" style={{ zIndex: 1 }}>
          <Intro />
        </div>
        <div className="tf-stack-panel" style={{ zIndex: 2 }}>
          <Lineup />
        </div>
      </div>
      <Schedule />
      <Tickets />
      <LocationSection />
      <Faq />
      <Footer />
    </div>
  );
}
