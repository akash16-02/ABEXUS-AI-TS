const cards = [
  {
    title: "Total Users",
    value: "25,430",
    growth: "+12.5%",
  },
  {
    title: "Revenue",
    value: "₹8.4L",
    growth: "+18.2%",
  },
  {
    title: "AI Predictions",
    value: "1.2M",
    growth: "+24%",
  },
  {
    title: "Accuracy",
    value: "98.7%",
    growth: "+3.4%",
  },
];

export default function KPICards() {
  return (
    <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">

      {cards.map((card) => (
        <div
          key={card.title}
          className="
            rounded-3xl
            border
            border-white/10
            bg-white/5
            p-6
            backdrop-blur-xl
            transition
            hover:scale-105
          "
        >

          <p className="text-gray-400">
            {card.title}
          </p>

          <h2 className="mt-3 text-4xl font-bold text-white">
            {card.value}
          </h2>

          <p className="mt-3 text-green-400">
            {card.growth}
          </p>

        </div>
      ))}

    </div>
  );
}