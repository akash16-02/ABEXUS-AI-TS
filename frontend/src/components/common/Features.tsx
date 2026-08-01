import { Brain, BarChart3, ShieldCheck, Zap } from "lucide-react";

const features = [
  {
    icon: <Brain size={40} className="text-cyan-400" />,
    title: "AI Insights",
    desc: "Analyze business data with powerful AI models and uncover hidden trends.",
  },
  {
    icon: <BarChart3 size={40} className="text-green-400" />,
    title: "Live Analytics",
    desc: "Monitor KPIs and performance with beautiful real-time dashboards.",
  },
  {
    icon: <ShieldCheck size={40} className="text-purple-400" />,
    title: "Secure Platform",
    desc: "Enterprise-grade security with encrypted data and role-based access.",
  },
  {
    icon: <Zap size={40} className="text-yellow-400" />,
    title: "Lightning Fast",
    desc: "Generate reports and predictions within seconds.",
  },
];

export default function Features() {
  return (
    <section className="bg-[#050816] px-6 py-24 text-white">
      <div className="mx-auto max-w-7xl">

        <div className="text-center">
          <h2 className="text-4xl font-bold">
            Why Choose <span className="text-cyan-400">ABEXUS AI?</span>
          </h2>

          <p className="mt-4 text-gray-400">
            Powerful AI features designed for modern businesses.
          </p>
        </div>

        <div className="mt-16 grid gap-8 md:grid-cols-2 lg:grid-cols-4">
          {features.map((feature) => (
            <div
              key={feature.title}
              className="rounded-3xl border border-white/10 bg-white/5 p-8 backdrop-blur-xl transition-all duration-300 hover:-translate-y-2 hover:border-cyan-400"
            >
              {feature.icon}

              <h3 className="mt-6 text-2xl font-semibold">
                {feature.title}
              </h3>

              <p className="mt-4 text-gray-400">
                {feature.desc}
              </p>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}