import Background from "./Background";
import DashboardPreview from "./DashboardPreview";

export default function Hero() {
  return (
    <section className="relative min-h-screen overflow-hidden bg-[#050816] text-white">
      
      {/* Premium Animated Background */}
      <Background />

      {/* Hero Content */}
      <div className="relative z-10 flex min-h-screen flex-col items-center justify-center px-6 py-24 text-center">

        {/* Badge */}
        <div className="mb-6 rounded-full border border-cyan-500/30 bg-cyan-500/10 px-5 py-2 text-sm font-medium text-cyan-300 backdrop-blur-md">
          🚀 AI Powered Business Intelligence
        </div>

        {/* Heading */}
        <h1 className="max-w-5xl text-5xl font-extrabold leading-tight md:text-7xl">
          Transform Your Business With{" "}
          <span className="bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">
            AI Powered Analytics
          </span>
        </h1>

        {/* Description */}
        <p className="mt-8 max-w-3xl text-lg leading-8 text-gray-300">
          Unlock powerful insights from your business data using
          Artificial Intelligence. Analyze trends, predict outcomes,
          and make smarter decisions with <b>ABEXUS AI</b>.
        </p>

        {/* Buttons */}
        <div className="mt-10 flex flex-wrap justify-center gap-5">

          <button
            className="
              rounded-xl
              bg-cyan-500
              px-8
              py-4
              font-semibold
              text-white
              transition-all
              duration-300
              hover:scale-105
              hover:bg-cyan-400
            "
          >
            Get Started 🚀
          </button>

          <button
            className="
              rounded-xl
              border
              border-cyan-500
              px-8
              py-4
              font-semibold
              text-cyan-400
              transition-all
              duration-300
              hover:bg-cyan-500
              hover:text-white
            "
          >
            Watch Demo
          </button>

        </div>

        {/* Dashboard Preview */}
        <DashboardPreview />

      </div>
    </section>
  );
}