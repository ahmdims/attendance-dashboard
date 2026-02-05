"use client";

import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  Legend,
} from "recharts";

const data = [
  {
    tanggal: "2025-05-02",
    Hadir: 30,
    Sakit: 5,
    Izin: 3,
    Alfa: 2,
  },
  {
    tanggal: "2025-05-22",
    Hadir: 25,
    Sakit: 6,
    Izin: 4,
    Alfa: 5,
  },
];

export default function AttendanceTrend() {
  return (
    <div className="bg-white p-6 rounded-xl shadow">
      <h2 className="font-semibold mb-4">
        Tren Kehadiran per Tanggal
      </h2>

      <BarChart width={400} height={300} data={data}>
        <XAxis dataKey="tanggal" />
        <YAxis />
        <Tooltip />
        <Legend />
        <Bar dataKey="Hadir" stackId="a" fill="#22c55e" />
        <Bar dataKey="Sakit" stackId="a" fill="#facc15" />
        <Bar dataKey="Izin" stackId="a" fill="#38bdf8" />
        <Bar dataKey="Alfa" stackId="a" fill="#ef4444" />
      </BarChart>

      <p className="text-sm text-slate-600 mt-4">
        Terlihat penurunan kehadiran pada pertemuan kedua,
        dengan peningkatan jumlah Alfa.
      </p>
    </div>
  );
}