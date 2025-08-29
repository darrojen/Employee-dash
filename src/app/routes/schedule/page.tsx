"use client";
import React, { useEffect, useState } from "react";
import { CalendarDays, Clock, CheckCircle } from "lucide-react";

const Schedule: React.FC = () => {
  const [time, setTime] = useState(new Date());
  const [activeStep, setActiveStep] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    let i = 0;
    const stepInterval = setInterval(() => {
      setActiveStep((prev) => (prev < timeline.length - 1 ? prev + 1 : prev));
      i++;
      if (i >= timeline.length) clearInterval(stepInterval);
    }, 1200);
    return () => clearInterval(stepInterval);
  }, []);

  const week = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
  const schedule = [
    { day: "Mon", task: "Team Standup", time: "09:00 AM" },
    { day: "Tue", task: "Client Meeting", time: "11:00 AM" },
    { day: "Wed", task: "Code Review", time: "02:00 PM" },
    { day: "Thu", task: "Design Sprint", time: "01:00 PM" },
    { day: "Fri", task: "Demo Prep", time: "04:00 PM" },
  ];

  const timeline = [
    { time: "08:00", label: "Start Work" },
    { time: "10:00", label: "Project Sync" },
    { time: "01:00", label: "Lunch" },
    { time: "03:00", label: "Deep Work" },
    { time: "06:00", label: "Wrap Up" },
  ];

  return (
    <div className="absolute top-0 left-[20rem] right-0 p-8 bg-white min-h-[97vh] rounded-2xl mr-[30px] mt-[30px] text-black flex flex-col gap-8 overflow-y-auto">

      {/* Header */}
      <div className="flex items-center justify-between animate-slideDown">
        <h2 className="text-2xl font-bold flex items-center gap-2">
          <CalendarDays className="w-6 h-6 text-indigo-600 animate-bounceIn" />
          Weekly Schedule
        </h2>
        <p className="text-gray-500 flex items-center gap-2 animate-fadeIn">
          <Clock className="w-5 h-5 text-gray-400" />
          {time.toLocaleTimeString()}
        </p>
      </div>

      {/* Weekly Grid */}
      <div className="bg-gray-50 p-6 rounded-2xl shadow grid grid-cols-7 gap-4 text-center">
        {week.map((d, idx) => (
          <div
            key={idx}
            className="flex flex-col gap-2 opacity-0 animate-fadeUp"
            style={{ animationDelay: `${idx * 0.15}s` }}
          >
            <p className="font-semibold">{d}</p>
            <div className="h-24 bg-indigo-100 rounded-lg flex items-center justify-center text-sm text-indigo-700 font-medium hover:scale-105 transition-transform">
              {schedule.find((s) => s.day === d)?.task || "—"}
            </div>
          </div>
        ))}
      </div>

      {/* Tasks */}
      <div className="bg-gray-50 p-6 rounded-2xl shadow">
        <h3 className="font-semibold mb-4 animate-fadeIn">Upcoming Tasks</h3>
        <ul className="space-y-3">
          {schedule.map((item, i) => (
            <li
              key={i}
              className="flex items-center justify-between bg-white rounded-xl p-3 shadow transform opacity-0 animate-fadeInUp"
              style={{ animationDelay: `${i * 0.2}s` }}
            >
              <div className="flex flex-col text-sm">
                <span className="font-bold text-gray-800">{item.task}</span>
                <span className="text-gray-500">{item.day}</span>
              </div>
              <span className="text-indigo-600 font-semibold">{item.time}</span>
            </li>
          ))}
        </ul>
      </div>

      {/* Timeline */}
      <div className="bg-gray-50 p-6 rounded-2xl shadow">
        <h3 className="font-semibold mb-6 animate-fadeIn">Daily Timeline</h3>
        <div className="relative border-l-2 border-indigo-300 ml-4">
          {timeline.map((e, i) => (
            <div
              key={i}
              className={`mb-8 ml-4 flex flex-col transition-opacity duration-700 ${
                i <= activeStep ? "opacity-100" : "opacity-30"
              }`}
              style={{ animationDelay: `${i * 0.25}s` }}
            >
              <div
                className={`absolute -left-3 w-6 h-6 rounded-full flex items-center justify-center shadow ${
                  i <= activeStep
                    ? "bg-indigo-500 text-white animate-pulseDot"
                    : "bg-gray-300 text-gray-100"
                }`}
              >
                <CheckCircle className="w-4 h-4" />
              </div>
              <p className="font-semibold text-gray-700">{e.label}</p>
              <p className="text-sm text-gray-500">{e.time}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Animations */}
      <style jsx>{`
        @keyframes fadeUp {
          0% { opacity: 0; transform: translateY(15px); }
          100% { opacity: 1; transform: translateY(0); }
        }
        @keyframes fadeIn {
          0% { opacity: 0; }
          100% { opacity: 1; }
        }
        @keyframes fadeInUp {
          0% { opacity: 0; transform: translateY(10px); }
          100% { opacity: 1; transform: translateY(0); }
        }
        @keyframes slideDown {
          0% { opacity: 0; transform: translateY(-20px); }
          100% { opacity: 1; transform: translateY(0); }
        }
        @keyframes bounceIn {
          0% { transform: scale(0.5); opacity: 0; }
          60% { transform: scale(1.1); opacity: 1; }
          100% { transform: scale(1); }
        }
        @keyframes pulseDot {
          0%, 100% { transform: scale(1); }
          50% { transform: scale(1.2); }
        }

        .animate-fadeUp { animation: fadeUp 0.6s forwards; }
        .animate-fadeIn { animation: fadeIn 0.6s forwards; }
        .animate-fadeInUp { animation: fadeInUp 0.7s forwards; }
        .animate-slideDown { animation: slideDown 0.7s forwards; }
        .animate-bounceIn { animation: bounceIn 0.8s forwards; }
        .animate-pulseDot { animation: pulseDot 1.5s infinite; }
      `}</style>
    </div>
  );
};

export default Schedule;
