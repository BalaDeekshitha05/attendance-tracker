import { useAuth } from "../context/AuthContext";
import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { attendance, employees } from "../utils/mockData";

export default function ManagerDashboard() {
  const { user, logout } = useAuth();
  const [todayAttendance, setTodayAttendance] = useState([]);
  const today = new Date().toISOString().slice(0, 10);

  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem("attendance")) || [];
    setTodayAttendance(saved.filter(a => a.date === today));
  }, []);

  const presentCount = todayAttendance.filter(a => a.status === "Present").length;
  const absentCount = todayAttendance.filter(a => a.status === "Absent").length;
  const totalEmployees = employees.length;

  return (
    <div className="p-6 max-w-4xl mx-auto">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold">Manager Dashboard</h1>
        <button className="bg-red-500 text-white px-4 py-2 rounded" onClick={logout}>Logout</button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
        <div className="p-4 bg-blue-100 rounded text-center">
          <h2 className="font-semibold">Total Employees</h2>
          <p className="text-xl">{totalEmployees}</p>
        </div>
        <div className="p-4 bg-green-100 rounded text-center">
          <h2 className="font-semibold">Present Today</h2>
          <p className="text-xl">{presentCount}</p>
        </div>
        <div className="p-4 bg-red-100 rounded text-center">
          <h2 className="font-semibold">Absent Today</h2>
          <p className="text-xl">{absentCount}</p>
        </div>
      </div>

      <div className="space-x-4 mb-6">
        <Link to="/manager/all-employees" className="bg-blue-600 text-white px-4 py-2 rounded">All Employees</Link>
        <Link to="/manager/team-calendar" className="bg-gray-600 text-white px-4 py-2 rounded">Team Calendar</Link>
        <Link to="/manager/reports" className="bg-green-600 text-white px-4 py-2 rounded">Reports</Link>
      </div>
    </div>
  );
}
