export default function Stats() {
  return (
    <section className="bg-[#050816] py-20 text-white">
      <div className="mx-auto max-w-6xl px-6">
        <h2 className="mb-10 text-center text-4xl font-bold">
          Our Statistics
        </h2>

        <div className="grid gap-8 md:grid-cols-4">
          <div className="rounded-2xl bg-white/5 p-8 text-center">
            <h3 className="text-5xl font-bold text-cyan-400">500+</h3>
            <p className="mt-2 text-gray-400">Clients</p>
          </div>

          <div className="rounded-2xl bg-white/5 p-8 text-center">
            <h3 className="text-5xl font-bold text-cyan-400">99%</h3>
            <p className="mt-2 text-gray-400">Accuracy</p>
          </div>

          <div className="rounded-2xl bg-white/5 p-8 text-center">
            <h3 className="text-5xl font-bold text-cyan-400">1M+</h3>
            <p className="mt-2 text-gray-400">Predictions</p>
          </div>

          <div className="rounded-2xl bg-white/5 p-8 text-center">
            <h3 className="text-5xl font-bold text-cyan-400">24/7</h3>
            <p className="mt-2 text-gray-400">Support</p>
          </div>
        </div>
      </div>
    </section>
  );
}