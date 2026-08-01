export default function AIInsights() {
  return (
    <div
      className="
        mt-10
        rounded-3xl
        border
        border-white/10
        bg-white/5
        p-8
        backdrop-blur-xl
      "
    >

      <h2 className="text-2xl font-bold text-white">
        🤖 AI Insights
      </h2>

      <p className="mt-3 text-gray-400">
        AI analyzed your business data and generated these insights.
      </p>


      <div className="mt-6 grid gap-5 md:grid-cols-3">


        <div className="rounded-2xl bg-white/5 p-5">
          <h3 className="text-cyan-400 font-semibold">
            Growth Prediction
          </h3>

          <p className="mt-2 text-gray-300">
            Revenue may increase by 24% next month.
          </p>
        </div>


        <div className="rounded-2xl bg-white/5 p-5">
          <h3 className="text-cyan-400 font-semibold">
            Customer Behavior
          </h3>

          <p className="mt-2 text-gray-300">
            Premium users showing higher engagement.
          </p>
        </div>


        <div className="rounded-2xl bg-white/5 p-5">
          <h3 className="text-cyan-400 font-semibold">
            AI Recommendation
          </h3>

          <p className="mt-2 text-gray-300">
            Optimize campaigns for better conversion.
          </p>
        </div>


      </div>

    </div>
  );
}