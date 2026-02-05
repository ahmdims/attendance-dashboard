export function groupTimeBuckets(times) {
  const buckets = {};

  times.forEach((time) => {
    if (!time) return;

    const [h, m] = time.split(":").map(Number);
    const totalMinutes = h * 60 + m;

    // bucket per 5 menit
    const bucketStart = Math.floor(totalMinutes / 5) * 5;
    const hour = String(Math.floor(bucketStart / 60)).padStart(2, "0");
    const minute = String(bucketStart % 60).padStart(2, "0");

    const label = `${hour}:${minute}`;
    buckets[label] = (buckets[label] || 0) + 1;
  });

  return {
    labels: Object.keys(buckets),
    data: Object.values(buckets),
  };
}