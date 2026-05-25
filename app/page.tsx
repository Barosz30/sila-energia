import { About } from "@/components/About/About";
import { ServiceArea } from "@/components/ServiceArea/ServiceArea";
import { Contact } from "@/components/Contact/Contact";
import { Footer } from "@/components/Footer/Footer";
import { Gallery } from "@/components/Gallery/Gallery";
import { Header } from "@/components/Header/Header";
import { Hero } from "@/components/Hero/Hero";
import { Hours } from "@/components/Hours/Hours";
import { Pricing } from "@/components/Pricing/Pricing";

export default function HomePage() {
  return (
    <>
      <Header />
      <main id="main">
        <Hero />
        <About />
        <ServiceArea />
        <Gallery />
        <Pricing />
        <Hours />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
