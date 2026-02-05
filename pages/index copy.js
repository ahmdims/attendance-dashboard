import { useState } from "react";
import * as XLSX from "xlsx";
import AttendanceChart from "../components222/SummaryCards";

export default function Home() {
  const [summary, setSummary] = useState(null);

  const handleFile = (e) => {
    const file = e.target.files[0];
    const reader = new FileReader();

    reader.onload = (evt) => {
      const data = new Uint8Array(evt.target.result);
      const workbook = XLSX.read(data, { type: "array" });
      const sheet = workbook.Sheets[workbook.SheetNames[0]];
      const json = XLSX.utils.sheet_to_json(sheet);

      // 🔥 OLAH DATA
      const result = { Hadir: 0, Alfa: 0, Sakit: 0, Izin: 0 };

      json.forEach(row => {
        const status = row["Status Kehadiran"];
        if (result[status] !== undefined) {
          result[status]++;
        }
      });

      setSummary(result);
    };

    reader.readAsArrayBuffer(file);
  };

  return (
    <div style={{ padding: 40 }}>
      <h1>📊 Analisis Kehadiran</h1>

      <input type="file" accept=".xlsx,.xls" onChange={handleFile} />

      {summary && <AttendanceChart data={summary} />}
    </div>
  );
}