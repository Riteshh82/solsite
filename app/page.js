import Header from "../components/Header";
import Hero from "../components/Hero";
import Ticker from "../components/Ticker";
import Services from "../components/Services";
import Work from "../components/Work";
import Trust from "../components/Trust";
import Process from "../components/Process";
import Pricing from "../components/Pricing";
import Faq from "../components/Faq";
import Contact from "../components/Contact";
import Cta from "../components/Cta";
import Footer from "../components/Footer";
import Reveal from "../components/Reveal";

export default function Home() {
  return (
    <>
      <Header />
      <main id="top">
        <Hero />
        <Ticker />
        <Services />
        <Work />
        <Trust />
        <Process />
        <Pricing />
        <Faq />
        <Contact />
        <Cta />
      </main>
      <Footer />
      <Reveal />
    </>
  );
}
