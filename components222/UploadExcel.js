"use client";

export default function UploadExcel({ onSuccess }) {
  const handleUpload = async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const formData = new FormData();
    formData.append("file", file);

    const res = await fetch("/api/upload", {
      method: "POST",
      body: formData,
    });

    const json = await res.json();
    onSuccess(json);
  };

  return (
    <div className="bg-white p-6 rounded-xl shadow mb-6">
      <label className="block font-medium mb-2">
        Upload File Excel Absensi
      </label>
      <input
        type="file"
        accept=".xlsx"
        onChange={handleUpload}
        className="border rounded p-2 w-full"
      />
    </div>
  );
}