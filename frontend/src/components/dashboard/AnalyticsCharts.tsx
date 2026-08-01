import {
  LineChart,
  Line,
  BarChart,
  Bar,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";


const data = [
  {
    month: "Jan",
    revenue: 4000,
    users: 2400,
    prediction: 3200,
  },
  {
    month: "Feb",
    revenue: 6000,
    users: 3200,
    prediction: 4500,
  },
  {
    month: "Mar",
    revenue: 8000,
    users: 4200,
    prediction: 6000,
  },
  {
    month: "Apr",
    revenue: 10000,
    users: 5200,
    prediction: 7500,
  },
  {
    month: "May",
    revenue: 12000,
    users: 6800,
    prediction: 9000,
  },
];


export default function AnalyticsCharts() {

  return (
    <div className="mt-10 grid gap-8 lg:grid-cols-2">


      {/* Revenue Chart */}
      <div className="
        rounded-3xl
        border
        border-white/10
        bg-white/5
        p-6
      ">

        <h2 className="mb-6 text-xl font-semibold">
          Revenue Growth 📈
        </h2>


        <ResponsiveContainer width="100%" height={300}>

          <LineChart data={data}>

            <CartesianGrid strokeDasharray="3 3" />

            <XAxis dataKey="month" />

            <YAxis />

            <Tooltip />

            <Line
              type="monotone"
              dataKey="revenue"
              stroke="#22d3ee"
              strokeWidth={3}
            />

          </LineChart>

        </ResponsiveContainer>

      </div>



      {/* User Chart */}
      <div className="
        rounded-3xl
        border
        border-white/10
        bg-white/5
        p-6
      ">

        <h2 className="mb-6 text-xl font-semibold">
          User Growth 👥
        </h2>


        <ResponsiveContainer width="100%" height={300}>

          <BarChart data={data}>

            <XAxis dataKey="month" />

            <YAxis />

            <Tooltip />

            <Bar
              dataKey="users"
              fill="#22d3ee"
            />

          </BarChart>

        </ResponsiveContainer>

      </div>



      {/* AI Prediction */}
      <div className="
        rounded-3xl
        border
        border-white/10
        bg-white/5
        p-6
        lg:col-span-2
      ">

        <h2 className="mb-6 text-xl font-semibold">
          AI Prediction Analytics 🤖
        </h2>


        <ResponsiveContainer width="100%" height={300}>

          <AreaChart data={data}>

            <XAxis dataKey="month" />

            <YAxis />

            <Tooltip />

            <Area
              type="monotone"
              dataKey="prediction"
              stroke="#22d3ee"
              fill="#22d3ee"
            />

          </AreaChart>

        </ResponsiveContainer>


      </div>


    </div>
  );
}