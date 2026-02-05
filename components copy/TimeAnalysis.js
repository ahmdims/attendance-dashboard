import { Bar } from "react-chartjs-2";

export default function TimeAnalysis({ times }) {
  // bucket waktu (menit)
  const buckets = {
    "≤ 07:00": 0,
    "07:01–07:10": 0,
    "07:11–07:30": 0,
    "> 07:30": 0,
  };

  times.forEach((t) => {
    if (!t) return;

    let totalMinutes = null;

    // CASE 1: waktu STRING "07:15"
    if (typeof t === "string" && t.includes(":")) {
      const [h, m] = t.split(":").map(Number);
      if (!isNaN(h) && !isNaN(m)) {
        totalMinutes = h * 60 + m;
      }
    }

    // CASE 2: waktu NUMBER dari Excel
    if (typeof t === "number") {
      // Excel time: fraction of day
      totalMinutes = Math.round(t * 24 * 60);
    }

    if (totalMinutes === null) return;

    if (totalMinutes <= 420) buckets["≤ 07:00"]++;
    else if (totalMinutes <= 430) buckets["07:01–07:10"]++;
    else if (totalMinutes <= 450) buckets["07:11–07:30"]++;
    else buckets["> 07:30"]++;
  });

  const data = {
    labels: Object.keys(buckets),
    datasets: [
      {
        label: "Jumlah Mahasiswa",
        data: Object.values(buckets),
        backgroundColor: "#4F46E5",
      },
    ],
  };

  return (
    <div style={{ marginTop: 60 }}>
      <h2>⏰ Analisis Ketepatan Waktu Kehadiran</h2>

      <p style={{ maxWidth: 700, marginBottom: 20 }}>
        Visualisasi ini menunjukkan sebaran waktu kedatangan mahasiswa.
        Mayoritas mahasiswa hadir pada rentang waktu awal perkuliahan,
        namun terdapat sebagian mahasiswa yang datang mendekati atau melewati
        batas waktu masuk.
      </p>

      <Bar data={data} />

      <p style={{ marginTop: 20, fontStyle: "italic" }}>
        “Mayoritas mahasiswa hadir di rentang jam 07:00–07:10, namun masih
        terdapat mahasiswa yang konsisten datang mendekati batas akhir waktu
        masuk.”
      </p>
    </div>
  );
}
