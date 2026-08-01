import { Star } from "lucide-react";

const testimonials = [
  {
    name: "Rahul Sharma",
    role: "CEO, TechNova",
    review:
      "ABEXUS AI transformed our business analytics. The dashboards are beautiful and the AI insights are incredibly accurate.",
  },
  {
    name: "Priya Nair",
    role: "Data Analyst",
    review:
      "The platform is fast, intuitive, and helped our team make better decisions using real-time analytics.",
  },
  {
    name: "Arjun Kumar",
    role: "Startup Founder",
    review:
      "The predictive analytics feature alone saved us hours every week. Highly recommended.",
  },
];

export default function Testimonials() {
  return (
    <section className="bg-[#050816] px-6 py-24 text-white">
      <div className="mx-auto max-w-7xl">

        <div className="text-center">
          <h2 className="text-4xl font-bold">
            What Our Customers Say
          </h2>

          <p className="mt-4 text-gray-400">
            Trusted by startups and enterprises.
          </p>
        </div>

        <div className="mt-16 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {testimonials.map((item) => (
            <div
              key={item.name}
              className="rounded-3xl border border-white/10 bg-white/5 p-8 backdrop-blur-xl"
            >
              <div className="mb-4 flex gap-1">
                {[1, 2, 3, 4, 5].map((star) => (
                  <Star
                    key={star}
                    size={18}
                    className="fill-yellow-400 text-yellow-400"
                  />
                ))}
              </div>

              <p className="text-gray-300 leading-7">
                "{item.review}"
              </p>

              <div className="mt-8">
                <h3 className="font-bold text-white">
                  {item.name}
                </h3>

                <p className="text-sm text-cyan-400">
                  {item.role}
                </p>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}