import formidable from "formidable";
import xlsx from "xlsx";
import fs from "fs";

export const config = {
  api: { bodyParser: false },
};

export default async function handler(req, res) {
  if (req.method !== "POST") {
    return res.status(405).json({ message: "Method not allowed" });
  }

  const form = formidable({
    keepExtensions: true,
  });

  try {
    const [fields, files] = await form.parse(req);

    const uploadedFile = files.file?.[0];

    if (!uploadedFile) {
      return res.status(400).json({ message: "File tidak ditemukan" });
    }

    const fileBuffer = fs.readFileSync(uploadedFile.filepath);

    const workbook = xlsx.read(fileBuffer);
    const sheet = workbook.Sheets[workbook.SheetNames[0]];

    const rows = xlsx.utils.sheet_to_json(sheet, { defval: "" });

    const summary = { Hadir: 0, Sakit: 0, Izin: 0, Alfa: 0 };
    const byDate = {};

    rows.forEach((row) => {
      const status = row["Status Kehadiran"]?.trim();
      const rawDate = row["Tanggal"];
      const waktu = row["Waktu Masuk"];

      if (!status || !rawDate) return;

      if (!["Hadir", "Sakit", "Izin", "Alfa"].includes(status)) return;

      if (status === "Hadir" && !waktu) return;

      const date = new Date(rawDate).toISOString().slice(0, 10);

      summary[status]++;

      if (!byDate[date]) {
        byDate[date] = { Hadir: 0, Sakit: 0, Izin: 0, Alfa: 0 };
      }

      byDate[date][status]++;
    });

    return res.status(200).json({ summary, byDate });

  } catch (error) {
    console.error(error);
    return res.status(500).json({ message: "Gagal memproses Excel" });
  }
}
