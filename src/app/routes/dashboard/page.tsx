"use client";
// import Details, { Top } from "@/app/components/userData";
import React, { useEffect, useState } from "react";
import { GoPeople } from "react-icons/go";
import { GrTasks } from "react-icons/gr";
import { BiTask, BiTaskX } from "react-icons/bi";
import { Top } from "@/app/components/userData";

const Dashboard: React.FC = () => {
  const totalEmployees = 120;
  const totalTasks = 320;
  const completedTasks = 260;
  const uncompletedTasks = totalTasks - completedTasks;
  const completionRate = Math.round((completedTasks / totalTasks) * 100);

  const barData = [
    { month: "Jan", tasks: 25 },
    { month: "Feb", tasks: 30 },
    { month: "Mar", tasks: 20 },
    { month: "Apr", tasks: 40 },
    { month: "May", tasks: 35 },
    { month: "Jun", tasks: 50 },
  ];

  const maxTasks = Math.max(...barData.map((d) => d.tasks));
  const totalMonthTasks = barData.reduce((sum, d) => sum + d.tasks, 0);

  const [animatedPercent, setAnimatedPercent] = useState(0);
  const [animatedBars, setAnimatedBars] = useState(barData.map(() => 0));
  const [chartType, setChartType] = useState<"bar" | "line" | "pie">("bar");
  const [lineLength, setLineLength] = useState(0);
  const [pieSlices, setPieSlices] = useState<number[]>([]);

  useEffect(() => {
    let percent = 0;
    const interval = setInterval(() => {
      percent += 1;
      if (percent > completionRate) {
        clearInterval(interval);
      } else {
        setAnimatedPercent(percent);
      }
    }, 20);

    setTimeout(() => {
      barData.forEach((d, i) => {
        setTimeout(() => {
          setAnimatedBars((prev) => {
            const updated = [...prev];
            updated[i] = d.tasks;
            return updated;
          });
        }, i * 200);
      });
    }, 500);

    return () => clearInterval(interval);
  }, [completionRate]);

  useEffect(() => {
    if (chartType === "line") {
      setLineLength(0);
      setTimeout(() => {
        setLineLength(1);
      }, 100);
    }
    if (chartType === "pie") {
      setPieSlices([]);
      barData.forEach((d, i) => {
        setTimeout(() => {
          setPieSlices((prev) => [...prev, d.tasks]);
        }, i * 500);
      });
    }
  }, [chartType, completionRate]);

  const buildLinePath = () => {
    return barData
      .map((d, i) => {
        const x = (i / (barData.length - 1)) * 280 + 10;
        const y = 180 - (d.tasks / maxTasks) * 160;
        return `${x},${y}`;
      })
      .join(" ");
  };

  const describeArc = (x: number, y: number, radius: number, startAngle: number, endAngle: number) => {
    const start = polarToCartesian(x, y, radius, endAngle);
    const end = polarToCartesian(x, y, radius, startAngle);
    const largeArcFlag = endAngle - startAngle <= 180 ? "0" : "1";
    return [
      "M", start.x, start.y,
      "A", radius, radius, 0, largeArcFlag, 0, end.x, end.y,
      "L", x, y,
      "Z",
    ].join(" ");
  };

  const polarToCartesian = (centerX: number, centerY: number, radius: number, angleInDegrees: number) => {
    const angleInRadians = ((angleInDegrees - 90) * Math.PI) / 180.0;
    return {
      x: centerX + radius * Math.cos(angleInRadians),
      y: centerY + radius * Math.sin(angleInRadians),
    };
  };

  const colors = ["#2563eb", "#16a34a", "#f59e0b", "#ef4444", "#9333ea", "#06b6d4"];

  return (
    <div className="absolute top-0 left-[20rem] right-0 p-6 bg-[#f9fafc] min-h-[97vh] rounded-2xl mr-[30px] mt-[30px] text-black flex flex-col gap-6">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
        <div className="rounded-2xl shadow-md bg-white p-6">
          <GoPeople className="text-[45px] border text-white bg-[#ec9e02] rounded-xl p-2" />
          <h3 className="text-gray-500 font-medium">Total Employees</h3>
          <p className="text-2xl font-bold">{totalEmployees}</p>
        </div>
        <div className="rounded-2xl shadow-md bg-white p-6">
          <GrTasks className="text-[45px] border text-white bg-blue-500 rounded-xl p-2" />
          <h3 className="text-gray-500 font-medium">Total Tasks</h3>
          <p className="text-2xl font-bold">{totalTasks}</p>
        </div>
        <div className="rounded-2xl shadow-md bg-white p-6">
          <BiTask className="text-[45px] border text-white bg-green-500 rounded-xl p-2" />
          <h3 className="text-gray-500 font-medium">Completed Tasks</h3>
          <p className="text-2xl font-bold">{completedTasks}</p>
        </div>
        <div className="rounded-2xl shadow-md bg-white p-6">
          <BiTaskX className="text-[45px] border text-white bg-red-500 rounded-xl p-2" />
          <h3 className="text-gray-500 font-medium">Uncompleted Tasks</h3>
          <p className="text-2xl font-bold">{uncompletedTasks}</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
        <div className="rounded-2xl shadow-md bg-white p-6 flex flex-col items-center justify-center">
          <h3 className="text-gray-600 font-semibold mb-4">Completion Target</h3>
          <div className="relative w-40 h-40">
            <svg className="w-40 h-40">
              <circle
                className="text-gray-200"
                strokeWidth="10"
                stroke="currentColor"
                fill="transparent"
                r="70"
                cx="80"
                cy="80"
              />
              <circle
                className="text-green-500 transition-all duration-500"
                strokeWidth="10"
                strokeLinecap="round"
                stroke="currentColor"
                fill="transparent"
                r="70"
                cx="80"
                cy="80"
                strokeDasharray={2 * Math.PI * 70}
                strokeDashoffset={
                  2 * Math.PI * 70 - (animatedPercent / 100) * 2 * Math.PI * 70
                }
              />
            </svg>
            <span className="absolute inset-0 flex items-center justify-center text-2xl font-bold text-green-600">
              {animatedPercent}%
            </span>
          </div>
        </div>

        <div className="rounded-2xl shadow-md bg-white p-6">
          <div className="flex justify-between items-center mb-4">
            <h3 className="text-gray-600 font-semibold">Tasks per Month</h3>
            <div className="space-x-2">
              <button
                className={`px-3 py-1 rounded-lg text-sm ${
                  chartType === "bar"
                    ? "bg-blue-600 text-white"
                    : "bg-gray-200 text-gray-600"
                }`}
                onClick={() => setChartType("bar")}
              >
                Bar
              </button>
              <button
                className={`px-3 py-1 rounded-lg text-sm ${
                  chartType === "line"
                    ? "bg-blue-600 text-white"
                    : "bg-gray-200 text-gray-600"
                }`}
                onClick={() => setChartType("line")}
              >
                Trend
              </button>
              <button
                className={`px-3 py-1 rounded-lg text-sm ${
                  chartType === "pie"
                    ? "bg-blue-600 text-white"
                    : "bg-gray-200 text-gray-600"
                }`}
                onClick={() => setChartType("pie")}
              >
                Pie
              </button>
            </div>
          </div>

          {chartType === "bar" && (
            <div className="flex items-end justify-between space-x-2 h-48">
              {barData.map((d, i) => (
                <div key={i} className="flex flex-col items-center">
                  <div
                    className="bg-blue-700 w-6 rounded-t transition-all duration-700 ease-out"
                    style={{
                      height: `${(animatedBars[i] / maxTasks) * 192}px`,
                    }}
                  />
                  <span className="text-xs mt-1">{d.month}</span>
                </div>
              ))}
            </div>
          )}

          {chartType === "line" && (
            <svg viewBox="0 0 300 200" className="w-full h-48">
              <polyline
                fill="none"
                stroke="#2563eb"
                strokeWidth="3"
                strokeDasharray="1000"
                strokeDashoffset={1000 - lineLength * 1000}
                points={buildLinePath()}
                style={{ transition: "stroke-dashoffset 2s ease-out" }}
              />
              {barData.map((d, i) => {
                const x = (i / (barData.length - 1)) * 280 + 10;
                const y = 180 - (d.tasks / maxTasks) * 160;
                return (
                  <circle
                    key={i}
                    cx={x}
                    cy={y}
                    r="4"
                    fill="#2563eb"
                    className="opacity-0 animate-fadeIn"
                    style={{ animationDelay: `${i * 0.3}s` }}
                  />
                );
              })}
            </svg>
          )}


{chartType === "pie" && (
  <div className="flex items-center justify-center h-48">
    <svg width="200" height="200" viewBox="0 0 200 200">
      {(() => {
        let startAngle = 0;
        return pieSlices.map((value, i) => {
          const sliceAngle = (value / totalMonthTasks) * 360;
          const path = describeArc(
            100,
            100,
            90,
            startAngle,
            startAngle + sliceAngle
          );

          const midAngle = startAngle + sliceAngle / 2;
          const labelPos = polarToCartesian(100, 100, 60, midAngle);

          startAngle += sliceAngle;
          return (
            <g key={i}>
              <path
                d={path}
                fill={colors[i % colors.length]}
                stroke="#fff"
                strokeWidth="2"
                className="transition-all duration-700 ease-out"
              />
              <text
                x={labelPos.x}
                y={labelPos.y}
                textAnchor="middle"
                fontSize="10"
                fill="#fff"
                fontWeight="bold"
              >
                {barData[i].month}
              </text>
            </g>
          );
        });
      })()}
    </svg>
  </div>
)}

        </div>
      </div>

      <div className="rounded-2xl shadow-md bg-white p-6">
        <h3 className="text-gray-600 font-semibold mb-4">Top Employees</h3>
        {/* <Details /> */}
        <Top/>
      </div>
    </div>
  );
};

export default Dashboard;
