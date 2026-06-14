 import {
   AreaChart,
   Area,
   XAxis,
   YAxis,
   Tooltip,
   CartesianGrid,
   ResponsiveContainer,
 } from "recharts";
const data = [
  {
    name: "Policy",
    return: 5.8,
  },
  {
    name: "FD",
    return: 7.0,
  },
  {
    name: "MF",
    return: 12.0,
  },
  {
    name: "NPS",
    return: 10.2,
  },
];

export default function IRRChart() {
  return (
    <div className="bg-white rounded-2xl shadow-md hover:shadow-2xl p-6">
      {" "}
      <h2 className="text-xl font-bold mb-4">Investment Return Comparison</h2>
      <ResponsiveContainer width="100%" height={300}>
        <AreaChart data={data}>
          <defs>
            <linearGradient id="colorReturn" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#7c3aed" stopOpacity={0.4} />

              <stop offset="95%" stopColor="#7c3aed" stopOpacity={0} />
            </linearGradient>
          </defs>
          <CartesianGrid strokeDasharray="3 3" />

          <XAxis dataKey="name" />

          <YAxis />

          <Tooltip
            contentStyle={{
              borderRadius: "12px",
              border: "none",
              boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
            }}
          />

          <Area
            type="monotone"
            dataKey="return"
            stroke="#7c3aed"
            fill="url(#colorReturn)"
            strokeWidth={3}
          />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
}
