import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Tooltip,
} from "chart.js";
import { Bar } from "react-chartjs-2";

ChartJS.register(CategoryScale, LinearScale, BarElement, Tooltip);

// helper: bucket waktu per 5 menit
function groupTimeBuckets(times) {
  const buckets = {};
  let lateCount = 0;

  times.forEach((time) => {
    if (!time) return;

    const [h, m] = time.split(":").map(Number);
    const totalMinutes = h * 60 + m;

    // hitung telat (contoh batas 07:30)
    if (totalMinutes > 450) lateCount++;

    const bucketStart = Math.floor(totalMinutes / 5) * 5;
    const hour = String(Math.floor(bucketStart / 60)).padStart(2, "0");
    const minute = String(bucketStart % 60).padStart(2, "0");

    const label = `${hour}:${minute}`;
    buckets[label] = (buckets[label] || 0) + 1;
  });

  return {
    labels: Object.keys(buckets),
    data: Object.values(buckets),
    lateCount,
    total: times.length,
  };
}

export default function TimePunctualityAnalysis({ attendanceData }) {
  const times = attendanceData.map((d) => d.waktu_masuk);
  const result = groupTimeBuckets(times);

  const punctualPercent =
    ((result.total - result.lateCount) / result.total) * 100;

  return (
    <div style={{ marginTop: 32 }}>
      <h2>Analisis Ketepatan Waktu Kehadiran</h2>

      {/* VISUAL */}
      <Bar
        data={{
          labels: result.labels,
          datasets: [
            {
              label: "Jumlah Mahasiswa",
              data: result.data,
            },
          ],
        }}
        options={{
          responsive: true,
          plugins: {
            legend: { display: false },
          },
          scales: {
            x: {
              title: { display: true, text: "Waktu Masuk" },
            },
            y: {
              beginAtZero: true,
              title: { display: true, text: "Jumlah Mahasiswa" },
            },
          },
        }}
      />

      {/* INSIGHT */}
      <div style={{ marginTop: 16 }}>
        <strong>Insight:</strong>
        <ul>
          <li>
            {result.lateCount} dari {result.total} mahasiswa datang melewati
            batas waktu masuk.
          </li>
          <li>
            Tingkat ketepatan waktu:{" "}
            {punctualPercent.toFixed(1)}%
          </li>
        </ul>
      </div>

      {/* CARA BICARA */}
      <div style={{ marginTop: 8, fontStyle: "italic" }}>
        “Kami juga menganalisis waktu kedatangan mahasiswa. Mayoritas mahasiswa
        hadir di awal jam perkuliahan, namun terdapat sebagian kecil mahasiswa
        yang konsisten datang mendekati atau melewati batas akhir waktu masuk.”
      </div>
    </div>
  );
}