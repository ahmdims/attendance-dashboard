"use client";

import { PieChart, Pie, Cell, Tooltip } from "recharts";

const data = [
  { name: "Hadir", value: 75 },
  { name: "Sakit", value: 10 },
  { name: "Izin", value: 5 },
  { name: "Alfa", value: 10 },
];

const COLORS = ["#22c55e", "#facc15", "#38bdf8", "#ef4444"];

export default function AttendancePie() {
  return (
    <div className="bg-white p-6 rounded-xl shadow">
      <h2 className="font-semibold mb-4">
        Komposisi Status Kehadiran
      </h2>

      <PieChart width={300} height={300}>
        <Pie
          data={data}
          dataKey="value"
          cx="50%"
          cy="50%"
          outerRadius={100}
        >
          {data.map((_, i) => (
            <Cell key={i} fill={COLORS[i]} />
          ))}
        </Pie>
        <Tooltip />
      </PieChart>

      <p className="text-sm text-slate-600 mt-4">
        Mayoritas mahasiswa hadir (75%). Namun masih terdapat
        15% Alfa dan Sakit yang perlu perhatian khusus.
      </p>
    </div>
  );
}
