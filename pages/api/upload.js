import formidable from "formidable";
import xlsx from "xlsx";

export const config = {
  api: { bodyParser: false },
};

export default function handler(req, res) {
  const form = formidable({ multiples: false });

  form.parse(req, async (err, fields, files) => {
    if (err) {
      return res.status(500).json({ error: "Upload gagal" });
    }

    if (!files.file) {
      return res.status(400).json({ error: "File tidak ditemukan" });
    }

    const filePath = Array.isArray(files.file)
      ? files.file[0].filepath
      : files.file.filepath;

    const workbook = xlsx.readFile(filePath);
    const sheet = workbook.Sheets[workbook.SheetNames[0]];
    const rows = xlsx.utils.sheet_to_json(sheet);

    const summary = { Hadir: 0, Sakit: 0, Izin: 0, Alfa: 0 };
    const byDate = {};
    const times = [];

    rows.forEach((r) => {
      const status = (r["Status Kehadiran"] || "").trim();
      const date = r["Tanggal"];
      const time = r["Waktu Masuk"];

      if (summary[status] !== undefined) summary[status]++;

      if (date) {
        if (!byDate[date]) {
          byDate[date] = { Hadir: 0, Sakit: 0, Izin: 0, Alfa: 0 };
        }
        if (byDate[date][status] !== undefined) {
          byDate[date][status]++;
        }
      }

      if (time) times.push(time);
    });

    res.status(200).json({
      summary,
      byDate,
      times,
      total: rows.length,
    });
  });
}
