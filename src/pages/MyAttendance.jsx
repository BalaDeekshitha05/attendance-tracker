import { useAuth } from "../context/AuthContext";
import { useState, useEffect } from "react";

export default function MyAttendance() {
  const { user } = useAuth();
  const [attendance, setAttendance] = useState([]);

  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem("attendance")) || [];
    setAttendance(saved.filter(a => a.email === user.email));
  }, [user]);

  return (
    <div className="p-6 max-w-4xl mx-auto">
      <h1 className="text-2xl font-bold mb-4">My Attendance History</h1>

      <table className="w-full border rounded">
        <thead>
          <tr className="bg-gray-200">
            <th className="p-2 border">Date</th>
            <th className="p-2 border">Status</th>
            <th className="p-2 border">Hours</th>
          </tr>
        </thead>
        <tbody>
          {attendance.slice().reverse().map((a, i) => (
            <tr key={i}>
              <td className="p-2 border">{a.date}</td>
              <td className="p-2 border">{a.status}</td>
              <td className="p-2 border">{a.hours || 0}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
