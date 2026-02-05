import { Pie } from "react-chartjs-2";
import { Chart as ChartJS, ArcElement, Tooltip, Legend } from "chart.js";
ChartJS.register(ArcElement, Tooltip, Legend);

export default function PieStatus({ summary }) {
  return (
    <>
      <h2>Komposisi Status Kehadiran</h2>
      <Pie
        data={{
          labels: Object.keys(summary),
          datasets: [
            {
              data: Object.values(summary),
            },
          ],
        }}
      />
      <p>
        Mayoritas mahasiswa hadir, namun masih terdapat absensi yang perlu
        diperhatikan.
      </p>
    </>
  );
}
