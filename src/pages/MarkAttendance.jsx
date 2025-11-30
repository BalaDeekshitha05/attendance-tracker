import { useAuth } from "../context/AuthContext";
import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

export default function MarkAttendance() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [attendance, setAttendance] = useState([]);
  const [todayStatus, setTodayStatus] = useState("Not Checked In");

  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem("attendance")) || [];
    setAttendance(saved.filter(a => a.email === user.email));

    const today = new Date().toISOString().slice(0, 10);
    const status = saved.find(a => a.email === user.email && a.date === today)?.status;
    if (status) setTodayStatus(status);
  }, [user]);

  const handleCheckIn = () => {
    const today = new Date().toISOString().slice(0, 10);
    const saved = JSON.parse(localStorage.getItem("attendance")) || [];
    const exists = saved.find(a => a.email === user.email && a.date === today);

    if (!exists) {
      saved.push({ email: user.email, date: today, status: "Present", hours: 0 });
      localStorage.setItem("attendance", JSON.stringify(saved));
      setAttendance(saved.filter(a => a.email === user.email));
      setTodayStatus("Present");
    }
  };

  const handleCheckOut = () => {
    const today = new Date().toISOString().slice(0, 10);
    const saved = JSON.parse(localStorage.getItem("attendance")) || [];
    const index = saved.findIndex(a => a.email === user.email && a.date === today);
    if (index !== -1) {
      saved[index].status = "Checked Out";
      saved[index].hours = 8; // mock hours
      localStorage.setItem("attendance", JSON.stringify(saved));
      setAttendance(saved.filter(a => a.email === user.email));
      setTodayStatus("Checked Out");
    }
  };

  return (
    <div className="p-6 max-w-2xl mx-auto">
      <h1 className="text-2xl font-bold mb-4">Mark Attendance</h1>
      <p className="mb-2">Today's status: {todayStatus}</p>

      <div className="space-x-4">
        <button
          onClick={handleCheckIn}
          className="bg-green-500 text-white px-4 py-2 rounded"
        >
          Check In
        </button>
        <button
          onClick={handleCheckOut}
          className="bg-red-500 text-white px-4 py-2 rounded"
        >
          Check Out
        </button>
        <button
          onClick={() => navigate("/employee/dashboard")}
          className="bg-gray-500 text-white px-4 py-2 rounded"
        >
          Back
        </button>
      </div>
    </div>
  );
}
