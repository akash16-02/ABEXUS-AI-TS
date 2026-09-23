import Navbar from "../../components/common/Navbar";
import Hero from "../../components/common/Hero";
import Features from "../../components/common/Features";
import Stats from "../../components/common/Stats";
import AnalyticsChart from "../../components/common/AnalyticsChart";
import Pricing from "../../components/common/Pricing";
import Testimonials from "../../components/common/Testimonials";
import AIWidget from "../../components/common/AIWidget";
import Footer from "../../components/common/Footer";
import Reveal from "../../components/common/Reveal";

export default function Home() {
  return (
    <div className="min-h-screen w-full overflow-x-hidden bg-[#050816] text-white">

      {/* ================= NAVBAR ================= */}

      <header className="fixed inset-x-0 top-0 z-[100] w-full">
        <Navbar />
      </header>

      {/* Navbar space */}
      <div className="h-20 w-full" />

      {/* ================= MAIN ================= */}

      <main className="w-full overflow-x-hidden">

        {/* ================= HERO ================= */}

        <section
          id="hero"
          className="w-full"
        >
          <div className="mx-auto w-full max-w-[1440px] px-5 sm:px-6 lg:px-10">
            <Hero />
          </div>
        </section>

        {/* ================= FEATURES ================= */}

        <Reveal>
          <section
            id="features"
            className="w-full py-16 sm:py-20 lg:py-24"
          >
            <div className="mx-auto w-full max-w-[1440px] px-5 sm:px-6 lg:px-10">
              <Features />
            </div>
          </section>
        </Reveal>

        {/* ================= STATS ================= */}

        <Reveal>
          <section
            id="stats"
            className="w-full py-16 sm:py-20 lg:py-24"
          >
            <div className="mx-auto w-full max-w-[1440px] px-5 sm:px-6 lg:px-10">
              <Stats />
            </div>
          </section>
        </Reveal>

        {/* ================= ANALYTICS ================= */}

        <Reveal>
          <section
            id="analytics"
            className="w-full py-16 sm:py-20 lg:py-24"
          >
            <div className="mx-auto w-full max-w-[1440px] px-5 sm:px-6 lg:px-10">
              <AnalyticsChart />
            </div>
          </section>
        </Reveal>

        {/* ================= PRICING ================= */}

        <Reveal>
          <section
            id="pricing"
            className="w-full py-16 sm:py-20 lg:py-24"
          >
            <div className="mx-auto w-full max-w-[1440px] px-5 sm:px-6 lg:px-10">
              <Pricing />
            </div>
          </section>
        </Reveal>

        {/* ================= TESTIMONIALS ================= */}

        <Reveal>
          <section
            id="testimonials"
            className="w-full py-16 sm:py-20 lg:py-24"
          >
            <div className="mx-auto w-full max-w-[1440px] px-5 sm:px-6 lg:px-10">
              <Testimonials />
            </div>
          </section>
        </Reveal>

        {/* ================= CONTACT ================= */}

        <section
          id="contact"
          className="w-full px-5 py-16 sm:px-6 sm:py-20 lg:px-10 lg:py-24"
        >
          <div className="mx-auto w-full max-w-[1440px]">

            <div
              className="
                mx-auto
                w-full
                max-w-[1100px]
                rounded-3xl
                border
                border-white/10
                bg-white/[0.03]
                p-6
                text-center
                backdrop-blur-xl
                sm:p-10
                lg:p-14
              "
            >
              <p
                className="
                  text-xs
                  font-semibold
                  uppercase
                  tracking-[0.18em]
                  text-cyan-400
                  sm:text-sm
                "
              >
                Get In Touch
              </p>

              <h2
                className="
                  mx-auto
                  mt-3
                  max-w-4xl
                  text-3xl
                  font-bold
                  leading-tight
                  text-white
                  sm:text-4xl
                  lg:text-5xl
                "
              >
                Ready to Transform Your Data?
              </h2>

              <p
                className="
                  mx-auto
                  mt-5
                  max-w-2xl
                  text-sm
                  leading-6
                  text-slate-400
                  sm:text-base
                  sm:leading-7
                "
              >
                Start using ABEXUS AI and turn your business
                data into powerful insights and smarter decisions.
              </p>

              <div className="mt-8 flex justify-center">
                <a
                  href="#hero"
                  className="
                    rounded-xl
                    bg-cyan-500
                    px-7
                    py-3
                    text-sm
                    font-semibold
                    text-white
                    transition
                    duration-300
                    hover:bg-cyan-400
                    hover:shadow-lg
                    hover:shadow-cyan-500/20
                  "
                >
                  Get Started
                </a>
              </div>
            </div>

          </div>
        </section>

      </main>

      {/* ================= FOOTER ================= */}

      <Footer />

      {/* ================= AI WIDGET ================= */}

      <div
        className="
          fixed
          bottom-5
          right-5
          z-[90]
          sm:bottom-6
          sm:right-6
        "
      >
        <AIWidget />
      </div>

    </div>
  );
}