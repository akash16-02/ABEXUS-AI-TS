import {
  LineChart,
  Line,
  ResponsiveContainer,
  CartesianGrid,
  XAxis,
  YAxis,
  Tooltip,
} from "recharts";

const data = [
  { month: "Jan", revenue: 20 },
  { month: "Feb", revenue: 35 },
  { month: "Mar", revenue: 42 },
  { month: "Apr", revenue: 58 },
  { month: "May", revenue: 72 },
  { month: "Jun", revenue: 90 },
  { month: "Jul", revenue: 120 },
];

export default function AnalyticsChart() {
  return (
    <div className="h-80 w-full rounded-2xl bg-[#0F172A] p-6">
      <h2 className="mb-6 text-xl font-bold text-white">
        Revenue Analytics
      </h2>

      <ResponsiveContainer width="100%" height="90%">
        <LineChart data={data}>
          <CartesianGrid stroke="#1E293B" strokeDasharray="3 3" />

          <XAxis dataKey="month" stroke="#94A3B8" />

          <YAxis stroke="#94A3B8" />

          <Tooltip />

          <Line
            type="monotone"
            dataKey="revenue"
            stroke="#22D3EE"
            strokeWidth={4}
            dot={{ r: 5 }}
            activeDot={{ r: 8 }}
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}