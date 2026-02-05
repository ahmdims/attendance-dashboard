import { useState } from "react";
import { Pie, Bar } from "react-chartjs-2";
import {
  Chart as ChartJS,
  ArcElement,
  BarElement,
  CategoryScale,
  LinearScale,
  Tooltip,
  Legend
} from "chart.js";

ChartJS.register(
  ArcElement,
  BarElement,
  CategoryScale,
  LinearScale,
  Tooltip,
  Legend
);

export default function Home() {
  const [data, setData] = useState(null);
  const [error, setError] = useState("");

  const uploadFile = async (e) => {
    const formData = new FormData();
    formData.append("file", e.target.files[0]);

    try {
      const res = await fetch("/api/upload", {
        method: "POST",
        body: formData
      });

      const json = await res.json();

      if (!json.summary || !json.byDate) {
        throw new Error("Data tidak valid");
      }

      setData(json);
    } catch (err) {
      setError("Gagal memproses file Excel");
    }
  };

  if (!data) {
    return (
      <div style={{ padding: 40 }}>
        <h2>Upload Excel Absensi</h2>
        <input type="file" accept=".xlsx,.xls" onChange={uploadFile} />
        {error && <p style={{ color: "red" }}>{error}</p>}
      </div>
    );
  }

  const pieData = {
    labels: Object.keys(data.summary),
    datasets: [{
      data: Object.values(data.summary),
      backgroundColor: ["#4CAF50", "#FFC107", "#2196F3", "#F44336"]
    }]
  };

  const dates = Object.keys(data.byDate);

  const barData = {
    labels: dates,
    datasets: ["Hadir", "Sakit", "Izin", "Alfa"].map(status => ({
      label: status,
      data: dates.map(d => data.byDate[d]?.[status] || 0),
      stack: "attendance"
    }))
  };

  return (
    <div style={{ padding: 40 }}>
      <h2>📊 Komposisi Status Kehadiran</h2>
      <Pie data={pieData} />

      <h2 style={{ marginTop: 50 }}>📈 Tren Kehadiran per Tanggal</h2>
      <Bar
        data={barData}
        options={{
          responsive: true,
          scales: {
            x: { stacked: true },
            y: { stacked: true }
          }
        }}
      />
    </div>
  );
}
