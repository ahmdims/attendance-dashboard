import { useState } from "react";
import {
  Container,
  Card,
  CardContent,
  Typography,
  Grid,
  Box,
  Chip
} from "@mui/material";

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

import dayjs from "dayjs";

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
      body: formData
    });

    setData(await res.json());
  };

  if (!data) {
    return (
      <Container sx={{ mt: 6 }}>
        <Card>
          <CardContent>
            <Typography variant="h5">Upload Excel Absensi</Typography>
            <Typography variant="body2" sx={{ mt: 1 }}>
              Upload file absensi mahasiswa (.xlsx)
            </Typography>
            <Box sx={{ mt: 3 }}>
              <input type="file" accept=".xlsx,.xls" onChange={uploadFile} />
            </Box>
          </CardContent>
        </Card>
      </Container>
    );
  }

  const total = Object.values(data.summary).reduce((a, b) => a + b, 0);
  const hadirPercent = ((data.summary.Hadir / total) * 100).toFixed(1);
  const absenPercent = (((data.summary.Alfa + data.summary.Sakit) / total) * 100).toFixed(1);

  const pieData = {
    labels: Object.keys(data.summary),
    datasets: [{
      data: Object.values(data.summary),
      backgroundColor: ["#4CAF50", "#FFC107", "#2196F3", "#F44336"]
    }]
  };

  const dates = Object.keys(data.byDate);
  const barData = {
    labels: dates.map(d => dayjs(d).format("DD MMM YYYY")),
    datasets: ["Hadir", "Sakit", "Izin", "Alfa"].map(status => ({
      label: status,
      data: dates.map(d => data.byDate[d][status]),
      stack: "attendance"
    }))
  };

  return (
    <Container sx={{ mt: 6, mb: 10 }}>

      {/* SUMMARY */}
      <Grid container spacing={3}>
        <Grid item xs={12} md={3}>
          <Card><CardContent>
            <Typography>Total Data</Typography>
            <Typography variant="h4">{total}</Typography>
          </CardContent></Card>
        </Grid>
        <Grid item xs={12} md={3}>
          <Card><CardContent>
            <Typography>Persentase Hadir</Typography>
            <Typography variant="h4">{hadirPercent}%</Typography>
            <Chip label="Mayoritas Hadir" color="success" size="small" />
          </CardContent></Card>
        </Grid>
        <Grid item xs={12} md={3}>
          <Card><CardContent>
            <Typography>Total Alfa</Typography>
            <Typography variant="h4">{data.summary.Alfa}</Typography>
          </CardContent></Card>
        </Grid>
        <Grid item xs={12} md={3}>
          <Card><CardContent>
            <Typography>Absensi (Alfa + Sakit)</Typography>
            <Typography variant="h4">{absenPercent}%</Typography>
          </CardContent></Card>
        </Grid>
      </Grid>

      {/* PIE */}
      <Card sx={{ mt: 5 }}>
        <CardContent>
          <Typography variant="h6">
            📊 Komposisi Status Kehadiran
          </Typography>

          <Typography sx={{ mt: 2 }}>
            Dari total data yang ada, mayoritas mahasiswa hadir dengan tingkat
            kehadiran sebesar <strong>{hadirPercent}%</strong>.
            Namun terdapat sekitar <strong>{absenPercent}%</strong> absensi
            karena Alfa dan Sakit yang perlu diperhatikan.
          </Typography>

          <Box sx={{ maxWidth: 400, mt: 4 }}>
            <Pie data={pieData} />
          </Box>
        </CardContent>
      </Card>

      {/* BAR */}
      <Card sx={{ mt: 5 }}>
        <CardContent>
          <Typography variant="h6">
            📈 Tren Kehadiran per Tanggal
          </Typography>

          <Typography sx={{ mt: 2 }}>
            Grafik berikut menunjukkan perbandingan kehadiran mahasiswa
            pada setiap pertemuan.
          </Typography>

          <Box sx={{ mt: 4 }}>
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
          </Box>

          <Typography sx={{ mt: 3 }}>
            Jika kita bandingkan antar tanggal, terlihat adanya variasi
            jumlah mahasiswa yang hadir tepat waktu, yang dapat menjadi
            bahan evaluasi kehadiran.
          </Typography>
        </CardContent>
      </Card>

    </Container>
  );
}
