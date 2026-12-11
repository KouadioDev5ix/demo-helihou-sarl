import Header from "@/components/Header";
import Hero from "@/components/Hero";
import { About, Gallery, Marquee, PolesFocus, Process, Stats } from "@/components/Sections";
import Services from "@/components/Services";
import Testimonials from "@/components/Testimonials";
import QuoteSection from "@/components/Quote";
import Footer, { MapBlock, WhatsAppFab } from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Marquee />
        <About />
        <Stats />
        <Services />
        <PolesFocus />
        <Gallery />
        <Process />
        <Testimonials />
        <QuoteSection />
        <MapBlock />
      </main>
      <Footer />
      <WhatsAppFab />
    </>
  );
}
