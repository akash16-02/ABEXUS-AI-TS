import Navbar from "../../components/common/Navbar";
import Hero from "../../components/common/Hero";
import Features from "../../components/common/Features";
import Stats from "../../components/common/Stats";
import Pricing from "../../components/common/Pricing";
import Testimonials from "../../components/common/Testimonials";
import AIWidget from "../../components/common/AIWidget";
import Footer from "../../components/common/Footer";
import Reveal from "../../components/common/Reveal";

export default function Home() {
  return (
    <>
      <Navbar />
      <Hero />

      <Reveal>
        <Features />
      </Reveal>

      <Reveal>
        <Stats />
      </Reveal>

      <Reveal>
        <Pricing />
      </Reveal>

      <Reveal>
        <Testimonials />
      </Reveal>

      <AIWidget />
      <Footer />
    </>
  );
}