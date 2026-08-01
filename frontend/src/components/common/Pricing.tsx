import { Check } from "lucide-react";

const plans = [
  {
    name: "Starter",
    price: "₹999",
    color: "border-cyan-500",
    features: [
      "AI Dashboard",
      "Basic Analytics",
      "5 Projects",
      "Email Support",
    ],
  },
  {
    name: "Professional",
    price: "₹2,999",
    color: "border-purple-500",
    popular: true,
    features: [
      "Everything in Starter",
      "Predictive Analytics",
      "Unlimited Projects",
      "API Access",
      "Priority Support",
    ],
  },
  {
    name: "Enterprise",
    price: "Custom",
    color: "border-green-500",
    features: [
      "Dedicated AI Models",
      "Custom Integrations",
      "Unlimited Team Members",
      "24/7 Support",
    ],
  },
];

export default function Pricing() {
  return (
    <section className="bg-[#050816] px-6 py-24 text-white">
      <div className="mx-auto max-w-7xl">

        <div className="text-center">
          <h2 className="text-4xl font-bold">
            Pricing Plans
          </h2>

          <p className="mt-4 text-gray-400">
            Choose the perfect plan for your business.
          </p>
        </div>

        <div className="mt-16 grid gap-8 lg:grid-cols-3">

          {plans.map((plan) => (
            <div
              key={plan.name}
              className={`relative rounded-3xl border ${plan.color} bg-white/5 p-8 backdrop-blur-xl`}
            >
              {plan.popular && (
                <span className="absolute right-6 top-6 rounded-full bg-cyan-500 px-3 py-1 text-xs font-bold">
                  MOST POPULAR
                </span>
              )}

              <h3 className="text-3xl font-bold">
                {plan.name}
              </h3>

              <p className="mt-4 text-5xl font-extrabold text-cyan-400">
                {plan.price}
              </p>

              <ul className="mt-8 space-y-4">
                {plan.features.map((feature) => (
                  <li
                    key={feature}
                    className="flex items-center gap-3"
                  >
                    <Check
                      size={18}
                      className="text-green-400"
                    />

                    {feature}
                  </li>
                ))}
              </ul>

              <button
                className="
                  mt-10
                  w-full
                  rounded-xl
                  bg-cyan-500
                  py-3
                  font-semibold
                  transition
                  hover:bg-cyan-400
                "
              >
                Get Started
              </button>

            </div>
          ))}

        </div>

      </div>
    </section>
  );
}