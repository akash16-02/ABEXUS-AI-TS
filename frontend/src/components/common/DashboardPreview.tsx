import AnalyticsChart from "./AnalyticsChart";

export default function DashboardPreview() {
  return (
    <div
      className="
        mt-16
        w-full
        max-w-6xl
        rounded-3xl
        border
        border-white/10
        bg-white/5
        backdrop-blur-xl
        p-8
        shadow-2xl
      "
    >
      {/* Header */}
      <div className="flex flex-col items-start justify-between gap-4 md:flex-row md:items-center">
        <div>
          <h2 className="text-2xl font-bold text-white">
            AI Analytics Dashboard
          </h2>

          <p className="mt-2 text-gray-400">
            Real-time business insights powered by ABEXUS AI.
          </p>
        </div>

        <div className="rounded-xl bg-cyan-500 px-4 py-2 font-semibold text-white">
          🔴 Live
        </div>
      </div>

      {/* Stats */}
      <div className="mt-8 grid gap-6 md:grid-cols-3">
        <div className="rounded-2xl border border-white/10 bg-[#111827]/80 p-6 backdrop-blur-lg">
          <h3 className="text-gray-400">Revenue</h3>

          <p className="mt-3 text-3xl font-bold text-cyan-400">
            $124K
          </p>

          <span className="mt-2 block text-sm text-green-400">
            ▲ +18%
          </span>
        </div>

        <div className="rounded-2xl border border-white/10 bg-[#111827]/80 p-6 backdrop-blur-lg">
          <h3 className="text-gray-400">Users</h3>

          <p className="mt-3 text-3xl font-bold text-green-400">
            18.2K
          </p>

          <span className="mt-2 block text-sm text-green-400">
            ▲ +12%
          </span>
        </div>

        <div className="rounded-2xl border border-white/10 bg-[#111827]/80 p-6 backdrop-blur-lg">
          <h3 className="text-gray-400">AI Accuracy</h3>

          <p className="mt-3 text-3xl font-bold text-purple-400">
            98.7%
          </p>

          <span className="mt-2 block text-sm text-green-400">
            ▲ +2%
          </span>
        </div>
      </div>

      {/* Analytics Chart */}
      <div className="mt-10">
        <AnalyticsChart />
      </div>
    </div>
  );
}