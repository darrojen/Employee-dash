"use client";
import React, { useEffect, useState } from "react";
import { Activity, TrendingUp, Award, Users } from "lucide-react";

export default function Performance() {
  const [mounted, setMounted] = useState(false);
  useEffect(() => {
    setMounted(true);
  }, []);

  const monthlyPerformance = [
    { label: "January", value: 70 },
    { label: "February", value: 82 },
    { label: "March", value: 90 },
    { label: "April", value: 65 },
  ];

  return (
    <div className="absolute top-0 left-[20rem] right-0 p-8 bg-gray-50 min-h-[97vh] rounded-2xl mr-[30px] mt-[30px] text-black overflow-hidden">
      {/* Title */}
      <h2 className="text-2xl font-bold text-gray-800 mb-6 flex items-center gap-2 animate-fadeInDown">
        <Activity className="text-indigo-600" /> Performance Overview
      </h2>

      {/* Top metrics */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
        {[
          { icon: <TrendingUp className="text-green-500 mb-2" />, value: "87%", label: "Avg Productivity" },
          { icon: <Award className="text-yellow-500 mb-2" />, value: "92%", label: "Goal Completion" },
          { icon: <Users className="text-indigo-500 mb-2" />, value: "56", label: "Active Employees" },
          { icon: <Activity className="text-pink-500 mb-2" />, value: "74%", label: "Engagement" },
        ].map((item, idx) => (
          <div
            key={idx}
            className={`bg-white rounded-2xl shadow p-6 flex flex-col items-center transform transition-all duration-700 ${
              mounted ? "animate-fadeInUp" : "opacity-0"
            }`}
            style={{ animationDelay: `${idx * 150}ms` }}
          >
            {item.icon}
            <p className="text-xl font-bold">{item.value}</p>
            <p className="text-sm text-gray-500">{item.label}</p>
          </div>
        ))}
      </div>

      {/* Main grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Progress bars */}
        <div className="bg-white rounded-2xl shadow p-6 animate-fadeInLeft">
          <h3 className="font-semibold text-lg mb-4">Monthly Performance</h3>
          {monthlyPerformance.map((item, idx) => (
            <div key={item.label} className="mb-4">
              <div className="flex justify-between text-sm mb-1">
                <span>{item.label}</span>
                <span>{item.value}%</span>
              </div>
              <div className="w-full h-2 bg-gray-200 rounded-full overflow-hidden">
                <div
                  className="h-2 rounded-full bg-indigo-500 transition-all duration-1000 ease-out"
                  style={{
                    width: mounted ? `${item.value}%` : "0%",
                    transitionDelay: `${idx * 200}ms`,
                  }}
                />
              </div>
            </div>
          ))}
        </div>

        {/* Pie chart */}
        <div className="bg-white rounded-2xl shadow p-6 flex flex-col items-center animate-fadeInUp">
          <h3 className="font-semibold text-lg mb-4">Department Breakdown</h3>
          <div
            className={`w-40 h-40 rounded-full transition-transform duration-1000 ease-out ${
              mounted ? "rotate-0" : "-rotate-90"
            }`}
            style={{
              background: `conic-gradient(
                #6366f1 0% 40%,
                #22c55e 40% 70%,
                #facc15 70% 100%
              )`,
            }}
          ></div>
          <div className="mt-4 space-y-1 text-sm">
            <p>
              <span className="inline-block w-3 h-3 bg-indigo-400 mr-2 rounded-sm"></span>{" "}
              Engineering (40%)
            </p>
            <p>
              <span className="inline-block w-3 h-3 bg-green-400 mr-2 rounded-sm"></span>{" "}
              Finance (30%)
            </p>
            <p>
              <span className="inline-block w-3 h-3 bg-yellow-400 mr-2 rounded-sm"></span>{" "}
              HR (30%)
            </p>
          </div>
        </div>

        {/* Radar-style skills */}
        <div className="bg-white rounded-2xl shadow p-6 animate-fadeInRight">
          <h3 className="font-semibold text-lg mb-4">Skill Ratings</h3>
          <div className="flex justify-center">
            <div className="relative w-40 h-40 rounded-full border border-gray-300">
              <div className="absolute inset-0 flex items-center justify-center">
                <p className="text-sm text-gray-500">Radar Chart</p>
              </div>
              {/* Fake radar rings */}
              <div className="absolute inset-4 rounded-full border border-gray-200"></div>
              <div className="absolute inset-8 rounded-full border border-gray-200"></div>
              <div className="absolute inset-12 rounded-full border border-gray-200"></div>
              {/* Points with spin animation */}
              <span className="absolute top-0 left-1/2 -translate-x-1/2 w-2 h-2 bg-indigo-500 rounded-full animate-pulse"></span>
              <span className="absolute bottom-0 left-1/2 -translate-x-1/2 w-2 h-2 bg-green-500 rounded-full animate-bounce"></span>
              <span className="absolute left-0 top-1/2 -translate-y-1/2 w-2 h-2 bg-yellow-500 rounded-full animate-ping"></span>
              <span className="absolute right-0 top-1/2 -translate-y-1/2 w-2 h-2 bg-pink-500 rounded-full animate-pulse"></span>
              <span className="absolute top-6 right-6 w-2 h-2 bg-blue-500 rounded-full animate-bounce"></span>
            </div>
          </div>
          <div className="mt-4 text-sm space-y-1">
            <p>
              <span className="inline-block w-3 h-3 bg-indigo-500 mr-2 rounded-sm"></span>{" "}
              Leadership
            </p>
            <p>
              <span className="inline-block w-3 h-3 bg-green-500 mr-2 rounded-sm"></span>{" "}
              Teamwork
            </p>
            <p>
              <span className="inline-block w-3 h-3 bg-yellow-500 mr-2 rounded-sm"></span>{" "}
              Innovation
            </p>
            <p>
              <span className="inline-block w-3 h-3 bg-pink-500 mr-2 rounded-sm"></span>{" "}
              Communication
            </p>
            <p>
              <span className="inline-block w-3 h-3 bg-blue-500 mr-2 rounded-sm"></span>{" "}
              Problem Solving
            </p>
          </div>
        </div>
      </div>

      {/* Custom keyframes */}
      <style jsx>{`
        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        @keyframes fadeInDown {
          from {
            opacity: 0;
            transform: translateY(-20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        @keyframes fadeInLeft {
          from {
            opacity: 0;
            transform: translateX(-20px);
          }
          to {
            opacity: 1;
            transform: translateX(0);
          }
        }
        @keyframes fadeInRight {
          from {
            opacity: 0;
            transform: translateX(20px);
          }
          to {
            opacity: 1;
            transform: translateX(0);
          }
        }
        .animate-fadeInUp {
          animation: fadeInUp 0.8s ease forwards;
        }
        .animate-fadeInDown {
          animation: fadeInDown 0.8s ease forwards;
        }
        .animate-fadeInLeft {
          animation: fadeInLeft 0.8s ease forwards;
        }
        .animate-fadeInRight {
          animation: fadeInRight 0.8s ease forwards;
        }
      `}</style>
    </div>
  );
}
