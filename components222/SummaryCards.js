export default function SummaryCards() {
  const data = {
    hadir: 75,
    sakit: 10,
    izin: 5,
    alfa: 10,
  };

  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
      {Object.entries(data).map(([key, value]) => (
        <div
          key={key}
          className="bg-white p-4 rounded-xl shadow"
        >
          <p className="text-sm capitalize text-slate-500">{key}</p>
          <p className="text-2xl font-bold">{value}%</p>
        </div>
      ))}
    </div>
  );
}