import { Bar } from "react-chartjs-2";
import { Chart as ChartJS, CategoryScale, LinearScale, BarElement } from "chart.js";
ChartJS.register(CategoryScale, LinearScale, BarElement);

export default function AttendanceByDate({ byDate }) {
  const dates = Object.keys(byDate);

  return (
    <>
      <h2>Tren Kehadiran per Tanggal</h2>
      <Bar
        data={{
          labels: dates,
          datasets: ["Hadir", "Sakit", "Izin", "Alfa"].map((s) => ({
            label: s,
            data: dates.map((d) => byDate[d][s]),
          })),
        }}
      />
      <p>
        Terlihat adanya perbedaan tingkat kehadiran antar pertemuan.
      </p>
    </>
  );
}