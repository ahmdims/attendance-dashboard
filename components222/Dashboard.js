import SummaryCards from "./SummaryCards";
import AttendancePie from "./AttendancePie";
import AttendanceTrend from "./AttendanceTrend";
import TimeAnalysis from "./AttendanceTrend";

export default function Dashboard() {
  return (
    <div className="p-6 space-y-6">
      <h1 className="text-2xl font-bold">
        Dashboard Kehadiran Mahasiswa
      </h1>

      <SummaryCards />

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <AttendancePie />
        <AttendanceTrend />
      </div>

      <TimeAnalysis />
    </div>
  );
}