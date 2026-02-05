"use client";

import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";

const COLORS = ["#22c55e", "#facc15", "#3b82f6", "#ef4444"];

export default function PieStatus({ data }) {
  if (!data?.statusCount) {
    return (
      <p className="text-gray-500 text-sm">
        Data status kehadiran belum tersedia
      </p>
    );
  }

  const pieData = Object.entries(data.statusCount).map(
    ([name, value]) => ({
      name,
      value,
    })
  );

  const total = pieData.reduce((a, b) => a + b.value, 0);
  const hadir = data.statusCount.Hadir || 0;
  const persenHadir = total
    ? ((hadir / total) * 100).toFixed(1)
    : 0;

  return (
    <div className="w-full h-[320px]">
      <p className="text-sm text-gray-600 mb-2">
        Tingkat Kehadiran:{" "}
        <span className="font-semibold">{persenHadir}%</span>
      </p>

      <ResponsiveContainer width="100%" height="100%">
        <PieChart>
          <Pie
            data={pieData}
            dataKey="value"
            nameKey="name"
            outerRadius={110}
            label
          >
            {pieData.map((_, index) => (
              <Cell
                key={index}
                fill={COLORS[index % COLORS.length]}
              />
            ))}
          </Pie>
          <Tooltip />
          <Legend />
        </PieChart>
      </ResponsiveContainer>
    </div>
  );
}