"use client";

import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";

export default function AttendanceByDate({ data }) {
  if (!data?.byDate) {
    return (
      <p className="text-gray-500 text-sm">
        Data kehadiran per tanggal belum tersedia
      </p>
    );
  }

  const chartData = Object.keys(data.byDate).map((date) => ({
    date,
    ...data.byDate[date],
  }));

  return (
    <div className="w-full h-[300px]">
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={chartData}>
          <XAxis dataKey="date" />
          <YAxis />
          <Tooltip />
          <Legend />
          <Bar dataKey="Hadir" stackId="a" />
          <Bar dataKey="Sakit" stackId="a" />
          <Bar dataKey="Izin" stackId="a" />
          <Bar dataKey="Alfa" stackId="a" />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}
