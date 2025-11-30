import { attendance } from "../utils/mockData";

export default function Reports() {
  const csvContent = "data:text/csv;charset=utf-8," 
    + ["Email,Date,Status,Hours"]
      .concat(attendance.map(a => `${a.email},${a.date},${a.status},${a.hours || 0}`))
      .join("\n");

  const downloadCSV = () => {
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", "attendance_reports.csv");
    document.body.appendChild(link);
    link.click();
  };

  return (
    <div className="p-6 max-w-2xl mx-auto">
      <h1 className="text-2xl font-bold mb-4">Export Attendance Reports</h1>
      <button
        onClick={downloadCSV}
        className="bg-blue-600 text-white px-4 py-2 rounded"
      >
        Download CSV
      </button>
    </div>
  );
}
