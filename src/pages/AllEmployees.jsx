import { employees, attendance } from "../utils/mockData";

export default function AllEmployees() {
  return (
    <div className="p-6 max-w-4xl mx-auto">
      <h1 className="text-2xl font-bold mb-4">All Employees Attendance</h1>
      <table className="w-full border rounded">
        <thead>
          <tr className="bg-gray-200">
            <th className="p-2 border">Name</th>
            <th className="p-2 border">Email</th>
            <th className="p-2 border">Today Status</th>
          </tr>
        </thead>
        <tbody>
          {employees.map((e, i) => {
            const todayStatus = (attendance.find(a => a.email === e.email)?.status) || "Not Checked In";
            return (
              <tr key={i}>
                <td className="p-2 border">{e.name}</td>
                <td className="p-2 border">{e.email}</td>
                <td className="p-2 border">{todayStatus}</td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}
