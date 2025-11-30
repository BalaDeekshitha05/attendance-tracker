// import { useAuth } from "../context/AuthContext";
// import { useState, useEffect } from "react";
// import { attendance } from "../utils/mockData";
// import { Link } from "react-router-dom";

// export default function EmployeeDashboard() {
//   const { user } = useAuth();
//   const [myAttendance, setMyAttendance] = useState([]);

//   useEffect(() => {
//     setMyAttendance(attendance.filter(a => a.email === user.email));
//   }, [user]);

//   const today = new Date().toISOString().slice(0, 10);
//   const todayStatus = myAttendance.find(a => a.date === today)?.status || "Not Checked In";

//   return (
//     <div className="p-6">
//       <h1 className="text-3xl font-bold">Welcome, {user.name}</h1>
//       <p>Today's Status: {todayStatus}</p>
//       <p>This Month Present: {myAttendance.filter(a => a.status==="Present").length}</p>
//       <p>This Month Absent: {myAttendance.filter(a => a.status==="Absent").length}</p>
//       <Link className="text-blue-500 underline" to="/employee/mark-attendance">Mark Attendance</Link>
//       <Link className="text-blue-500 underline ml-4" to="/employee/history">My Attendance History</Link>
//     </div>
//   );
// }

import { useAuth } from "../context/AuthContext";
import { useState, useEffect } from "react";
import { Link } from "react-router-dom";

export default function EmployeeDashboard() {
  const { user, logout } = useAuth();
  const [attendance, setAttendance] = useState([]);

  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem("attendance")) || [];
    setAttendance(saved.filter(a => a.email === user.email));
  }, [user]);

  const today = new Date().toISOString().slice(0, 10);
  const todayStatus = attendance.find(a => a.date === today)?.status || "Not Checked In";
  const presentCount = attendance.filter(a => a.status === "Present").length;
  const absentCount = attendance.filter(a => a.status === "Absent").length;

  return (
    <div className="p-6 max-w-4xl mx-auto">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold">Welcome, {user.name}</h1>
        <button className="bg-red-500 text-white px-4 py-2 rounded" onClick={logout}>
          Logout
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
        <div className="p-4 bg-blue-100 rounded text-center">
          <h2 className="font-semibold">Today's Status</h2>
          <p className="text-xl">{todayStatus}</p>
        </div>
        <div className="p-4 bg-green-100 rounded text-center">
          <h2 className="font-semibold">Present This Month</h2>
          <p className="text-xl">{presentCount}</p>
        </div>
        <div className="p-4 bg-red-100 rounded text-center">
          <h2 className="font-semibold">Absent This Month</h2>
          <p className="text-xl">{absentCount}</p>
        </div>
      </div>

      <div className="space-x-4 mb-6">
        <Link to="/employee/mark-attendance" className="bg-blue-600 text-white px-4 py-2 rounded">
          Mark Attendance
        </Link>
        <Link to="/employee/history" className="bg-gray-600 text-white px-4 py-2 rounded">
          My Attendance History
        </Link>
        <Link to="/employee/profile" className="bg-green-600 text-white px-4 py-2 rounded">
          Profile
        </Link>
      </div>

      <h2 className="text-2xl font-semibold mb-2">Recent Attendance</h2>
      <table className="w-full border rounded">
        <thead>
          <tr className="bg-gray-200">
            <th className="p-2 border">Date</th>
            <th className="p-2 border">Status</th>
          </tr>
        </thead>
        <tbody>
          {attendance.slice(-7).reverse().map((a, i) => (
            <tr key={i}>
              <td className="p-2 border">{a.date}</td>
              <td className="p-2 border">{a.status}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
