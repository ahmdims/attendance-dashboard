import "./globals.css";

export const metadata = {
  title: "Attendance Dashboard",
  description: "Dashboard Analisis Kehadiran Mahasiswa",
};

export default function RootLayout({ children }) {
  return (
    <html lang="id">
      <body className="bg-gray-100 text-gray-800">
        {children}
      </body>
    </html>
  );
}
