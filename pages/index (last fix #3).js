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

  const uploadFile = async (e) => {
    const formData = new FormData();
    formData.append("file", e.target.files[0]);

    const res = await fetch("/api/upload", {
      method: "POST",
      body: formData,
    });

    setData(await res.json());
  };

  if (!data) {
    return (
      <div style={styles.center}>
        <h1>📊 Dashboard Analisis Kehadiran</h1>
        <p>Upload file Excel absensi mahasiswa</p>
        <input type="file" accept=".xlsx,.xls" onChange={uploadFile} />
      </div>
    );
  }

  /* ================= KPI ================= */
  const total = Object.values(data.summary).reduce((a, b) => a + b, 0);
  const hadirPercent = ((data.summary.Hadir / total) * 100).toFixed(1);

  /* ================= PIE ================= */
  const pieData = {
    labels: Object.keys(data.summary),
    datasets: [{
      data: Object.values(data.summary),
      backgroundColor: ["#22C55E", "#FACC15", "#3B82F6", "#EF4444"]
    }]
  };

  /* ================= BAR ================= */
  const dates = Object.keys(data.byDate);

  const barData = {
    labels: dates,
    datasets: ["Hadir", "Sakit", "Izin", "Alfa"].map((status, i) => ({
      label: status,
      data: dates.map(d => data.byDate[d][status]),
      backgroundColor: ["#22C55E", "#FACC15", "#3B82F6", "#EF4444"][i],
      stack: "attendance"
    }))
  };

  /* ================= TIME ================= */
  const buckets = {
    "≤ 07:00": 0,
    "07:01–07:10": 0,
    "07:11–07:30": 0,
    "> 07:30": 0
  };

  data.times.forEach(t => {
    if (!t) return;

    let minutes = null;
    if (typeof t === "string" && t.includes(":")) {
      const [h, m] = t.split(":").map(Number);
      minutes = h * 60 + m;
    }
    if (typeof t === "number") {
      minutes = Math.round(t * 24 * 60);
    }
    if (!minutes) return;

    if (minutes <= 420) buckets["≤ 07:00"]++;
    else if (minutes <= 430) buckets["07:01–07:10"]++;
    else if (minutes <= 450) buckets["07:11–07:30"]++;
    else buckets["> 07:30"]++;
  });

  const timeData = {
    labels: Object.keys(buckets),
    datasets: [{
      label: "Jumlah Mahasiswa",
      data: Object.values(buckets),
      backgroundColor: "#6366F1"
    }]
  };

  return (
    <div style={styles.page}>
      <h1>📊 Dashboard Analisis Kehadiran</h1>

      {/* KPI */}
      <div style={styles.kpiGrid}>
        <KPI title="Persentase Hadir" value={`${hadirPercent}%`} />
        <KPI title="Sakit" value={data.summary.Sakit} />
        <KPI title="Izin" value={data.summary.Izin} />
        <KPI title="Alfa" value={data.summary.Alfa} />
      </div>

      {/* PIE */}
      <Section title="Komposisi Status Kehadiran">
        <div style={styles.grid2}>
          <Pie data={pieData} />
          <Insight>
            Dari total data yang ada, sekitar <b>{hadirPercent}% mahasiswa hadir</b>.
            Namun masih terdapat sekitar{" "}
            <b>{100 - hadirPercent}%</b> mahasiswa yang tidak hadir karena
            Alfa dan Sakit, yang perlu menjadi perhatian dalam evaluasi kehadiran.
          </Insight>
        </div>
      </Section>

      {/* BAR */}
      <Section title="Tren Kehadiran per Tanggal">
        <Bar data={barData} options={{ scales: { x: { stacked: true }, y: { stacked: true } } }} />
        <Insight>
          Jika kita bandingkan antar pertemuan, terlihat adanya fluktuasi jumlah
          mahasiswa yang hadir. Analisis ini dapat digunakan untuk mengevaluasi
          konsistensi kehadiran mahasiswa dari waktu ke waktu.
        </Insight>
      </Section>

      {/* TIME */}
      <Section title="Analisis Ketepatan Waktu Kehadiran">
        <Bar data={timeData} />
        <Insight>
          Mayoritas mahasiswa hadir pada rentang jam <b>07:00–07:10</b>.
          Namun terdapat sejumlah mahasiswa yang datang mendekati atau melewati
          batas akhir waktu masuk, yang mengindikasikan potensi keterlambatan
          berulang.
        </Insight>
      </Section>
    </div>
  );
}

/* ===== COMPONENTS ===== */
const KPI = ({ title, value }) => (
  <div style={styles.kpi}>
    <p>{title}</p>
    <h2>{value}</h2>
  </div>
);

const Section = ({ title, children }) => (
  <div style={styles.section}>
    <h2>{title}</h2>
    {children}
  </div>
);

const Insight = ({ children }) => (
  <p style={styles.insight}>{children}</p>
);

/* ===== STYLES ===== */
const styles = {
  page: { padding: 40, fontFamily: "sans-serif", background: "#F9FAFB" },
  center: { padding: 60, textAlign: "center" },
  kpiGrid: { display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: 20 },
  kpi: { background: "#fff", padding: 20, borderRadius: 10, textAlign: "center" },
  section: { background: "#fff", padding: 30, borderRadius: 12, marginTop: 40 },
  grid2: { display: "grid", gridTemplateColumns: "1fr 1fr", gap: 30 },
  insight: { marginTop: 20, color: "#374151", maxWidth: 700 }
};
