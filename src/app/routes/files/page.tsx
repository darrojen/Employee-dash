"use client";
import React from "react";
import { FileText, Share2, Trash2, Image } from "lucide-react";

const Files: React.FC = () => {
  const weeklyUploads = [
    { day: "Mon", files: 15 },
    { day: "Tue", files: 20 },
    { day: "Wed", files: 12 },
    { day: "Thu", files: 18 },
    { day: "Fri", files: 25 },
    { day: "Sat", files: 10 },
    { day: "Sun", files: 8 },
  ];

  const recentFiles = [
    { name: "Report Q1.pdf", type: "PDF", size: "2.1MB" },
    { name: "Presentation.pptx", type: "PPTX", size: "3.4MB" },
    { name: "Invoice.docx", type: "DOCX", size: "1.2MB" },
    { name: "TeamPhoto.jpg", type: "IMG", size: "4.7MB" },
    { name: "Notes.txt", type: "TXT", size: "0.3MB" },
  ];

  return (
    <div className="absolute top-0 left-[20rem] right-0 p-8 bg-white min-h-[97vh] rounded-2xl mr-[30px] mt-[30px] flex gap-8 overflow-hidden">
      {/* Inline animations */}
      <style jsx>{`
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes slideIn {
          from { opacity: 0; transform: translateX(-30px); }
          to { opacity: 1; transform: translateX(0); }
        }
        @keyframes growBar {
          from { width: 0%; }
          to { width: var(--target-width); }
        }
        @keyframes popIn {
          0% { transform: scale(0.8); opacity: 0; }
          100% { transform: scale(1); opacity: 1; }
        }
        .animate-fadeIn { animation: fadeIn 0.6s ease forwards; }
        .animate-slideIn { animation: slideIn 0.6s ease forwards; }
        .animate-popIn { animation: popIn 0.5s ease forwards; }
        .bar-animate { animation: growBar 1s ease-out forwards; }
      `}</style>

      {/* Sidebar Stats */}
      <div className="w-1/4 flex flex-col gap-6">
        {[
          { icon: <FileText className="text-indigo-600 w-8 h-8" />, label: "Total Files", value: "1,240", color: "indigo" },
          { icon: <Share2 className="text-green-600 w-8 h-8" />, label: "Shared Files", value: "325", color: "green" },
          { icon: <Trash2 className="text-red-600 w-8 h-8" />, label: "Deleted Files", value: "58", color: "red" },
        ].map((stat, idx) => (
          <div
            key={idx}
            className={`bg-${stat.color}-50 p-6 rounded-2xl shadow flex items-center gap-4 opacity-0 animate-slideIn`}
            style={{ animationDelay: `${idx * 200}ms` }}
          >
            {stat.icon}
            <div>
              <p className="text-sm text-gray-600">{stat.label}</p>
              <p className={`text-xl font-bold text-${stat.color}-700`}>{stat.value}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Main Content */}
      <div className="flex-1 flex flex-col gap-8">
        {/* Donut Storage Ratio */}
        <div className="bg-gray-50 rounded-2xl shadow p-6 flex flex-col items-center opacity-0 animate-popIn">
          <h3 className="font-semibold mb-4">Storage Usage</h3>
          <div className="relative w-40 h-40 rounded-full bg-gray-200 animate-popIn" style={{ animationDelay: "200ms" }}>
            <div
              className="absolute inset-0 rounded-full border-[16px] border-indigo-500"
              style={{ clipPath: "inset(0 20% 0 0)" }}
            ></div>
            <div
              className="absolute inset-0 rounded-full border-[16px] border-green-500"
              style={{ clipPath: "inset(0 40% 0 20%)" }}
            ></div>
            <div
              className="absolute inset-0 rounded-full border-[16px] border-blue-500"
              style={{ clipPath: "inset(0 60% 0 40%)" }}
            ></div>
            <div
              className="absolute inset-0 rounded-full border-[16px] border-red-500"
              style={{ clipPath: "inset(0 80% 0 60%)" }}
            ></div>
            <div className="absolute inset-6 bg-white rounded-full flex items-center justify-center">
              <p className="font-bold text-lg text-gray-700">92%</p>
            </div>
          </div>
          <div className="flex gap-4 mt-4 text-sm text-gray-600">
            <span className="flex items-center gap-1">
              <span className="w-3 h-3 bg-indigo-500 rounded"></span> PDF
            </span>
            <span className="flex items-center gap-1">
              <span className="w-3 h-3 bg-green-500 rounded"></span> DOCX
            </span>
            <span className="flex items-center gap-1">
              <span className="w-3 h-3 bg-blue-500 rounded"></span> IMG
            </span>
            <span className="flex items-center gap-1">
              <span className="w-3 h-3 bg-red-500 rounded"></span> Others
            </span>
          </div>
        </div>

        {/* Weekly Uploads */}
        <div className="bg-gray-50 rounded-2xl shadow p-6 opacity-0 animate-fadeIn" style={{ animationDelay: "300ms" }}>
          <h3 className="font-semibold mb-4">Weekly Uploads</h3>
          <div className="flex flex-col gap-3">
            {weeklyUploads.map((d, idx) => (
              <div key={idx} className="opacity-0 animate-fadeIn" style={{ animationDelay: `${idx * 150}ms` }}>
                <div className="flex justify-between text-sm text-gray-600 mb-1">
                  <span>{d.day}</span>
                  <span>{d.files} files</span>
                </div>
                <div className="h-4 w-full bg-gray-200 rounded-full overflow-hidden">
                  <div
                    className="bg-indigo-500 h-full bar-animate"
                    style={{
                      "--target-width": `${(d.files / 25) * 100}%`,
                      animationDelay: `${idx * 200}ms`,
                    } as React.CSSProperties}
                  ></div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Recent Files */}
        <div className="bg-gray-50 rounded-2xl shadow p-6 opacity-0 animate-fadeIn" style={{ animationDelay: "600ms" }}>
          <h3 className="font-semibold mb-4">Recent Files</h3>
          <div className="grid grid-cols-2 gap-4">
            {recentFiles.map((f, idx) => (
              <div
                key={idx}
                className="bg-white p-4 rounded-xl shadow-sm flex justify-between items-center transform opacity-0 animate-popIn"
                style={{ animationDelay: `${idx * 200}ms` }}
              >
                <div className="flex items-center gap-3">
                  {f.type === "IMG" ? (
                    <Image className="text-blue-500 w-6 h-6" />
                  ) : (
                    <FileText className="text-indigo-500 w-6 h-6" />
                  )}
                  <div>
                    <p className="font-medium text-gray-700">{f.name}</p>
                    <p className="text-xs text-gray-500">
                      {f.type} • {f.size}
                    </p>
                  </div>
                </div>
                <button className="text-indigo-500 hover:text-indigo-700 text-sm font-semibold">
                  Open
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Files;
