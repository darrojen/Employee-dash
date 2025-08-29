"use client";
import React from "react";
import {
  UserCheck,
  UserX,
  Home,
  Trophy,
  AlertTriangle,
} from "lucide-react";

const Attendance: React.FC = () => {
  const weekly = [
    { day: "Mon", present: 18, absent: 2 },
    { day: "Tue", present: 20, absent: 0 },
    { day: "Wed", present: 17, absent: 3 },
    { day: "Thu", present: 19, absent: 1 },
    { day: "Fri", present: 18, absent: 2 },
    { day: "Sat", present: 10, absent: 10 },
    { day: "Sun", present: 5, absent: 15 },
  ];

  const monthly = Array.from({ length: 30 }, (_, i) => {
    const rnd = Math.random();
    return {
      day: i + 1,
      status: rnd > 0.8 ? "absent" : rnd > 0.6 ? "remote" : "present",
    };
  });

  const topPerformers = [
    { name: "Alice Johnson", rate: "98%" },
    { name: "Michael Smith", rate: "96%" },
    { name: "Sophia Davis", rate: "95%" },
  ];

  const alerts = [
    { msg: "James was absent 3 days in a row", type: "warning" },
    { msg: "Sarah joined late today", type: "info" },
    { msg: "Team A had perfect attendance this week 🎉", type: "success" },
  ];

  return (
    <div className="absolute top-0 left-[20rem] right-0 p-8 bg-white min-h-[97vh] rounded-2xl mr-[30px] mt-[30px] flex gap-8 text-black overflow-hidden">
      
      {/* Sidebar Stats */}
      <div className="w-1/4 flex flex-col gap-6 animate-slideInLeft">
        <div className="bg-indigo-50 p-6 rounded-2xl shadow flex items-center gap-4 hover:scale-105 transition-transform duration-300">
          <UserCheck className="text-green-600 w-8 h-8" />
          <div>
            <p className="text-sm text-gray-600">Present</p>
            <p className="text-xl font-bold text-green-700">320</p>
          </div>
        </div>
        <div className="bg-red-50 p-6 rounded-2xl shadow flex items-center gap-4 hover:scale-105 transition-transform duration-300">
          <UserX className="text-red-600 w-8 h-8" />
          <div>
            <p className="text-sm text-gray-600">Absent</p>
            <p className="text-xl font-bold text-red-700">25</p>
          </div>
        </div>
        <div className="bg-blue-50 p-6 rounded-2xl shadow flex items-center gap-4 hover:scale-105 transition-transform duration-300">
          <Home className="text-blue-600 w-8 h-8" />
          <div>
            <p className="text-sm text-gray-600">Remote</p>
            <p className="text-xl font-bold text-blue-700">45</p>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 flex flex-col gap-8 animate-fadeIn">
        {/* Donut Attendance Ratio */}
        <div className="bg-gray-50 rounded-2xl shadow p-6 flex flex-col items-center animate-scaleUp">
          <h3 className="font-semibold mb-4">Attendance Ratio</h3>
          <div className="relative w-40 h-40 rounded-full bg-gray-200">
            <div
              className="absolute inset-0 rounded-full border-[16px] border-green-500 transition-all duration-700"
              style={{ clipPath: "inset(0 20% 0 0)" }}
            ></div>
            <div
              className="absolute inset-0 rounded-full border-[16px] border-blue-500 transition-all duration-700 delay-200"
              style={{ clipPath: "inset(0 40% 0 20%)" }}
            ></div>
            <div
              className="absolute inset-0 rounded-full border-[16px] border-red-500 transition-all duration-700 delay-300"
              style={{ clipPath: "inset(0 60% 0 40%)" }}
            ></div>
            <div className="absolute inset-6 bg-white rounded-full flex items-center justify-center">
              <p className="font-bold text-lg text-gray-700">84%</p>
            </div>
          </div>
        </div>

        {/* Weekly Attendance Horizontal Bars */}
        <div className="bg-gray-50 rounded-2xl shadow p-6 animate-slideInUp">
          <h3 className="font-semibold mb-4">Weekly Attendance</h3>
          <div className="flex flex-col gap-3">
            {weekly.map((d, idx) => (
              <div key={idx} className="opacity-0 animate-fadeIn" style={{ animationDelay: `${idx * 100}ms` }}>
                <div className="flex justify-between text-sm text-gray-600 mb-1">
                  <span>{d.day}</span>
                  <span>{d.present + d.absent} total</span>
                </div>
                <div className="h-4 w-full bg-gray-200 rounded-full flex overflow-hidden">
                  <div
                    className="bg-green-500 transition-all duration-700"
                    style={{ width: `${(d.present / 20) * 100}%` }}
                  ></div>
                  <div
                    className="bg-red-500 transition-all duration-700"
                    style={{ width: `${(d.absent / 20) * 100}%` }}
                  ></div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Monthly Compact Calendar */}
        <div className="bg-gray-50 rounded-2xl shadow p-6">
          <h3 className="font-semibold mb-4">Monthly Overview</h3>
          <div className="grid grid-cols-7 gap-2">
            {monthly.map((d, i) => (
              <div
                key={d.day}
                className={`w-10 h-10 rounded-lg flex items-center justify-center text-xs font-semibold text-white opacity-0 animate-popIn`}
                style={{ animationDelay: `${i * 40}ms` }}
              >
                <span
                  className={`
                    ${d.status === "present" ? "bg-green-500" : ""}
                    ${d.status === "absent" ? "bg-red-500" : ""}
                    ${d.status === "remote" ? "bg-blue-500" : ""}
                    w-full h-full flex items-center justify-center rounded-lg
                  `}
                >
                  {d.day}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* 🏆 Top Performers */}
        <div className="bg-gray-50 rounded-2xl shadow p-6 animate-fadeIn">
          <h3 className="font-semibold mb-4 flex items-center gap-2">
            <Trophy className="text-yellow-500" /> Top Performers
          </h3>
          <ul className="space-y-3">
            {topPerformers.map((p, i) => (
              <li
                key={i}
                className="flex justify-between items-center bg-white p-3 rounded-xl shadow hover:scale-[1.02] transition"
              >
                <span className="font-medium">{p.name}</span>
                <span className="text-green-600 font-bold">{p.rate}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* 🔔 Attendance Alerts */}
        <div className="bg-gray-50 rounded-2xl shadow p-6 animate-fadeIn">
          <h3 className="font-semibold mb-4 flex items-center gap-2">
            <AlertTriangle className="text-red-500" /> Attendance Alerts
          </h3>
          <div className="space-y-3">
            {alerts.map((a, i) => (
              <div
                key={i}
                className={`p-3 rounded-xl flex items-center gap-2 text-sm shadow ${
                  a.type === "warning"
                    ? "bg-yellow-50 text-yellow-700"
                    : a.type === "info"
                    ? "bg-blue-50 text-blue-700"
                    : "bg-green-50 text-green-700"
                }`}
              >
                {a.msg}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Custom Animations */}
      <style jsx>{`
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(10px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes slideInLeft {
          from { opacity: 0; transform: translateX(-50px); }
          to { opacity: 1; transform: translateX(0); }
        }
        @keyframes slideInUp {
          from { opacity: 0; transform: translateY(50px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes scaleUp {
          from { transform: scale(0.8); opacity: 0; }
          to { transform: scale(1); opacity: 1; }
        }
        @keyframes popIn {
          from { transform: scale(0.5); opacity: 0; }
          to { transform: scale(1); opacity: 1; }
        }

        .animate-fadeIn { animation: fadeIn 0.6s ease forwards; }
        .animate-slideInLeft { animation: slideInLeft 0.8s ease forwards; }
        .animate-slideInUp { animation: slideInUp 0.8s ease forwards; }
        .animate-scaleUp { animation: scaleUp 0.7s ease forwards; }
        .animate-popIn { animation: popIn 0.4s ease forwards; }
      `}</style>
    </div>
  );
};

export default Attendance;
