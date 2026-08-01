function Hero() {
  return (
    <section className="min-h-screen flex flex-col justify-center items-center text-center px-6">

      <h1 className="text-6xl font-extrabold text-white leading-tight">
        AI Powered
        <br />
        <span className="text-cyan-400">
          Data Analytics Platform
        </span>
      </h1>

      <p className="mt-8 text-gray-300 text-xl max-w-3xl">
        Upload your datasets, visualize insights,
        generate reports and discover hidden trends
        with Artificial Intelligence.
      </p>

      <button className="mt-10 bg-cyan-500 hover:bg-cyan-400 px-8 py-4 rounded-xl text-white text-lg transition">
        Explore Dashboard
      </button>

    </section>
  );
}

export default Hero;