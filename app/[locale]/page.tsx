import Nav from "@/components/Nav";
import FloatingCta from "@/components/FloatingCta";
import Hero from "@/components/Hero";
import Intro from "@/components/Intro";
import Lineup from "@/components/Lineup";
import Schedule from "@/components/Schedule";
import Tickets from "@/components/Tickets";
import Gallery from "@/components/Gallery";
import LocationSection from "@/components/LocationSection";
import Faq from "@/components/Faq";
import Footer from "@/components/Footer";

export default function Home() {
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
      <Nav />
      <FloatingCta />
      <Hero />
      <Intro />
      <Lineup />
      <Schedule />
      <Tickets />
      <Gallery />
      <LocationSection />
      <Faq />
      <Footer />
    </div>
  );
}
