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

  /* ================= EMPTY STATE ================= */
  if (!data) {
    return (
      <div style={styles.empty}>
        <div style={styles.emptyCard}>
          <h1>📊 Dashboard Analisis Kehadiran</h1>
          <p>Upload file Excel absensi mahasiswa untuk mulai analisis</p>
          <input type="file" accept=".xlsx,.xls" onChange={uploadFile} />
        </div>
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
      {/* HEADER */}
      <header style={styles.header}>
        <h1>📊 Dashboard Analisis Kehadiran</h1>
        <p>Ringkasan dan visualisasi data absensi mahasiswa</p>
      </header>

      <main style={styles.main}>
        {/* KPI */}
        <section style={styles.kpiGrid}>
          <KPI title="Persentase Hadir" value={`${hadirPercent}%`} />
          <KPI title="Sakit" value={data.summary.Sakit} />
          <KPI title="Izin" value={data.summary.Izin} />
          <KPI title="Alfa" value={data.summary.Alfa} />
        </section>

        {/* PIE */}
        <Section title="Komposisi Status Kehadiran">
          <div style={styles.attendanceWrap}>
            
            {/* Chart */}
            <div style={styles.chartBoxLarge}>
              <Pie
                data={pieData}
                options={{
                  plugins: {
                    legend: {
                      position: "bottom",
                      labels: {
                        boxWidth: 16,
                        padding: 18,
                        font: { size: 13 }
                      }
                    }
                  },
                  maintainAspectRatio: false
                }}
              />
            </div>

            {/* Text */}
            <div style={styles.attendanceText}>
              <h3>Ringkasan Kehadiran</h3>
              <p>
                Dari keseluruhan data absensi, sebanyak{" "}
                <b>{hadirPercent}% mahasiswa tercatat hadir</b>.
              </p>
              <p>
                Proporsi ketidakhadiran yang berasal dari{" "}
                <b>Alfa, Izin, dan Sakit</b> perlu menjadi perhatian
                dalam evaluasi kedisiplinan dan kondisi mahasiswa.
              </p>
            </div>

          </div>
        </Section>

        {/* BAR */}
        <Section title="Tren Kehadiran per Tanggal">
          <Bar
            data={barData}
            options={{ scales: { x: { stacked: true }, y: { stacked: true } } }}
          />
          <Insight>
            Terlihat adanya fluktuasi kehadiran antar pertemuan.
            Data ini dapat membantu evaluasi konsistensi mahasiswa.
          </Insight>
        </Section>

        {/* TIME */}
        <Section title="Analisis Ketepatan Waktu">
          <Bar data={timeData} />
          <Insight>
            Mayoritas mahasiswa hadir tepat waktu,
            namun masih ada indikasi keterlambatan berulang.
          </Insight>
        </Section>
      </main>
    </div>
  );
}

/* ===== UI COMPONENTS ===== */
const KPI = ({ title, value }) => (
  <div style={styles.kpi}>
    <span>{title}</span>
    <strong>{value}</strong>
  </div>
);

const Section = ({ title, children }) => (
  <section style={styles.section}>
    <h2>{title}</h2>
    {children}
  </section>
);

const Insight = ({ children }) => (
  <div style={styles.insight}>{children}</div>
);

/* ===== STYLES ===== */
const styles = {
  page: {
    minHeight: "100vh",
    background: "#F9FAFB",
    fontFamily: "Inter, sans-serif",
    color: "#111827"
  },
  header: {
    padding: "32px 40px",
    borderBottom: "1px solid #E5E7EB"
  },
  main: {
    padding: 40,
    display: "flex",
    flexDirection: "column",
    gap: 40
  },

  /* Empty */
  empty: {
    minHeight: "100vh",
    display: "grid",
    placeItems: "center",
    background: "#F9FAFB"
  },
  emptyCard: {
    background: "#fff",
    padding: 40,
    borderRadius: 16,
    textAlign: "center",
    boxShadow: "0 10px 30px rgba(0,0,0,.05)"
  },

  /* KPI */
  kpiGrid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(180px,1fr))",
    gap: 20
  },
  kpi: {
    background: "#fff",
    padding: 24,
    borderRadius: 14,
    display: "flex",
    flexDirection: "column",
    gap: 6,
    boxShadow: "0 6px 18px rgba(0,0,0,.04)"
  },

  /* Section */
  section: {
    background: "#fff",
    padding: 32,
    borderRadius: 16,
    boxShadow: "0 10px 30px rgba(0,0,0,.04)"
  },

  grid2: {
    display: "grid",
    gridTemplateColumns: "1fr 1fr",
    gap: 32,
    alignItems: "center"
  },

  insight: {
    background: "#F3F4F6",
    padding: 20,
    borderRadius: 12,
    color: "#374151",
    lineHeight: 1.6
  },

  attendanceWrap: {
    display: "grid",
    gridTemplateColumns: "420px 1fr",
    gap: 48,
    alignItems: "center"
  },

  chartBoxLarge: {
    height: 360,
    width: "100%",
    display: "flex",
    justifyContent: "center",
    alignItems: "center"
  },

  attendanceText: {
    maxWidth: 520,
    display: "flex",
    flexDirection: "column",
    gap: 14,
    color: "#374151",
    lineHeight: 1.7
  },
};
