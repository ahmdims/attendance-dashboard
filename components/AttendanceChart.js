import {
  Chart as ChartJS,
  ArcElement,
  Tooltip,
  Legend
} from "chart.js";
import { Pie } from "react-chartjs-2";

ChartJS.register(ArcElement, Tooltip, Legend);

export default function AttendanceChart({ data }) {
  const chartData = {
    labels: Object.keys(data),
    datasets: [
      {
        data: Object.values(data),
      }
    ]
  };

  return (
    <div style={{ width: 400, marginTop: 30 }}>
      <Pie data={chartData} />
    </div>
  );
}