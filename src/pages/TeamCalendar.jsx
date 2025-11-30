import { attendance, employees } from "../utils/mockData";

export default function TeamCalendar() {
  return (
    <div className="p-6 max-w-4xl mx-auto">
      <h1 className="text-2xl font-bold mb-4">Team Calendar</h1>
      <p className="mb-4 text-gray-600">Showing last 7 days attendance</p>
      <table className="w-full border rounded">
        <thead>
          <tr className="bg-gray-200">
            <th className="p-2 border">Employee</th>
            {[...Array(7)].map((_, i) => {
              const d = new Date();
              d.setDate(d.getDate() - i);
              return <th key={i} className="p-2 border">{d.toISOString().slice(0,10)}</th>;
            })}
          </tr>
        </thead>
        <tbody>
          {employees.map((e, i) => (
            <tr key={i}>
              <td className="p-2 border">{e.name}</td>
              {[...Array(7)].map((_, j) => {
                const d = new Date();
                d.setDate(d.getDate() - j);
                const record = attendance.find(a => a.email === e.email && a.date === d.toISOString().slice(0,10));
                return <td key={j} className="p-2 border">{record?.status || "-"}</td>;
              })}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
