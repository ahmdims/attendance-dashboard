import { useState } from "react";
import PieStatus from "../components222/AttendancePie";
import AttendanceByDate from "../components222/Dashboard";
import TimeAnalysis from "../components222/AttendanceTrend";

export default function Home() {
  const [data, setData] = useState(null);

  const uploadFile = async (e) => {
    const file = e.target.files[0];
    const fd = new FormData();
    fd.append("file", file);

    const res = await fetch("/api/upload", {
      method: "POST",
      body: fd,
    });

    const json = await res.json();
    setData(json);
  };

  return (
    <div style={{ padding: 24 }}>
      <h1>Dashboard Absensi Mahasiswa</h1>

      <input type="file" accept=".xlsx" onChange={uploadFile} />

      {data && (
        <>
          <PieStatus summary={data.summary} />
          <AttendanceByDate byDate={data.byDate} />
          <TimeAnalysis times={data.times} />
        </>
      )}
    </div>
  );
}
