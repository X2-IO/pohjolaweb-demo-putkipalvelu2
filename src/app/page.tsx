import Hero from "@/components/sections/Hero";
import Services from "@/components/sections/Services";
import Heritage from "@/components/sections/Heritage";
import WhyUs from "@/components/sections/WhyUs";
import Process from "@/components/sections/Process";
import Trust from "@/components/sections/Trust";
import ParallaxBand from "@/components/sections/ParallaxBand";
import Testimonials from "@/components/sections/Testimonials";
import ContactCTA from "@/components/sections/ContactCTA";

/*
 * Etusivu. Osiot järjestyksessä:
 * Hero → Palvelut → Tarina (#meista) → Miksi me → Prosessi →
 * Luottamus → Työpajaband → Arvostelut → Yhteydenotto-CTA.
 * (Navbar ja Footer tulevat layout.tsx:stä.)
 */
export default function HomePage() {
  return (
    <>
      <Hero />
      <Services />
      <Heritage />
      <WhyUs />
      <Process />
      <Trust />
      <ParallaxBand />
      <Testimonials />
      <ContactCTA />
    </>
  );
}
