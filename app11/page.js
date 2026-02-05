"use client";

import { useState } from "react";
import UploadExcel from "../components222/UploadExcel";
import PieStatus from "../components222/PieStatus";
import AttendanceByDate from "../components222/AttendanceByDate";
import TimeAnalysis from "../components222/TimeAnalysis";

export default function Home() {
  const [data, setData] = useState(null);

  return (
    <main className="p-8 space-y-8 bg-gray-50 min-h-screen">
      <UploadExcel onResult={setData} />

      {data && (
        <>
          <PieStatus data={data} />
          <AttendanceByDate data={data} />
          <TimeAnalysis data={data} />
        </>
      )}
    </main>
  );
}
