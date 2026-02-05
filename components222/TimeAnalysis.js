"use client";

import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

export default function TimeAnalysis({ data }) {
  if (!data?.timeDistribution) {
    return (
      <p className="text-gray-500 text-sm">
        Data waktu kehadiran belum tersedia
      </p>
    );
  }

  const chartData = Object.entries(data.timeDistribution).map(
    ([time, count]) => ({
      time,
      count,
    })
  );

  const total = chartData.reduce((a, b) => a + b.count, 0);
  const tepatWaktu =
    chartData
      .filter((d) => d.time <= "07:10")
      .reduce((a, b) => a + b.count, 0) || 0;

  const persenTepat = total
    ? ((tepatWaktu / total) * 100).toFixed(1)
    : 0;

  return (
    <div className="w-full h-[320px]">
      <p className="text-sm text-gray-600 mb-2">
        Ketepatan waktu hadir:{" "}
        <span className="font-semibold">{persenTepat}%</span>
      </p>

      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={chartData}>
          <XAxis dataKey="time" />
          <YAxis allowDecimals={false} />
          <Tooltip />
          <Bar dataKey="count" fill="#6366f1" />
        </BarChart>
      </ResponsiveContainer>

      <p className="text-xs text-gray-500 mt-2">
        Mayoritas mahasiswa hadir di rentang awal perkuliahan, namun masih
        terdapat kehadiran mendekati batas akhir waktu masuk.
      </p>
    </div>
  );
}