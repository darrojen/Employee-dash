"use client";
import React, { useEffect, useState } from "react";
import { GoPeople } from "react-icons/go";
import { FaUserCheck, FaUserTimes, FaUserPlus } from "react-icons/fa";

const Hiring: React.FC = () => {
  const totalApplicants = 120;
  const shortlisted = 50;
  const hired = 25;
  const rejected = 45;

  const shortlistRate = Math.round((shortlisted / totalApplicants) * 100);
  const hireRate = Math.round((hired / totalApplicants) * 100);

  const [animatedShortlist, setAnimatedShortlist] = useState(0);
  const [animatedHire, setAnimatedHire] = useState(0);

  useEffect(() => {
    let count = 0;
    const shortlistTimer = setInterval(() => {
      count++;
      if (count > shortlistRate) clearInterval(shortlistTimer);
      else setAnimatedShortlist(count);
    }, 20);

    let count2 = 0;
    const hireTimer = setInterval(() => {
      count2++;
      if (count2 > hireRate) clearInterval(hireTimer);
      else setAnimatedHire(count2);
    }, 30);

    return () => {
      clearInterval(shortlistTimer);
      clearInterval(hireTimer);
    };
  }, [shortlistRate, hireRate]);

  const openRoles = [
    { title: "Frontend Developer", applicants: 15 },
    { title: "Backend Engineer", applicants: 22 },
    { title: "UI/UX Designer", applicants: 10 },
    { title: "Data Scientist", applicants: 18 },
  ];

  return (
    <div className="absolute top-0 left-[20rem] right-0 p-8 bg-[#f9fafc] min-h-[97vh] rounded-2xl mr-[30px] mt-[30px] text-black flex flex-col gap-8">
      {/* Header */}
      <div>
        <h2 className="text-2xl font-bold text-gray-800">Hiring Overview</h2>
        <p className="text-gray-500">Track applicants and roles at a glance</p>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="bg-white shadow-md rounded-2xl p-6 flex flex-col gap-2">
          <GoPeople className="text-[40px] text-blue-600" />
          <span className="text-gray-500 text-sm">Total Applicants</span>
          <p className="text-2xl font-bold">{totalApplicants}</p>
        </div>
        <div className="bg-white shadow-md rounded-2xl p-6 flex flex-col gap-2">
          <FaUserPlus className="text-[40px] text-yellow-500" />
          <span className="text-gray-500 text-sm">Shortlisted</span>
          <p className="text-2xl font-bold">{shortlisted}</p>
        </div>
        <div className="bg-white shadow-md rounded-2xl p-6 flex flex-col gap-2">
          <FaUserCheck className="text-[40px] text-green-500" />
          <span className="text-gray-500 text-sm">Hired</span>
          <p className="text-2xl font-bold">{hired}</p>
        </div>
        <div className="bg-white shadow-md rounded-2xl p-6 flex flex-col gap-2">
          <FaUserTimes className="text-[40px] text-red-500" />
          <span className="text-gray-500 text-sm">Rejected</span>
          <p className="text-2xl font-bold">{rejected}</p>
        </div>
      </div>

      {/* Progress Section */}
      <div className="bg-white shadow-md rounded-2xl p-6 flex flex-col md:flex-row justify-between gap-8">
        {/* Shortlist Progress */}
        <div className="flex-1">
          <h3 className="text-gray-700 font-semibold mb-2">Shortlist Rate</h3>
          <div className="w-full bg-gray-200 rounded-full h-4 overflow-hidden">
            <div
              className="bg-yellow-500 h-4 transition-all duration-500"
              style={{ width: `${animatedShortlist}%` }}
            />
          </div>
          <p className="text-right text-sm mt-1 font-medium">{animatedShortlist}%</p>
        </div>

        {/* Hire Progress */}
        <div className="flex-1">
          <h3 className="text-gray-700 font-semibold mb-2">Hire Rate</h3>
          <div className="w-full bg-gray-200 rounded-full h-4 overflow-hidden">
            <div
              className="bg-green-500 h-4 transition-all duration-500"
              style={{ width: `${animatedHire}%` }}
            />
          </div>
          <p className="text-right text-sm mt-1 font-medium">{animatedHire}%</p>
        </div>
      </div>

      {/* Open Roles */}
      <div className="bg-white shadow-md rounded-2xl p-6">
        <h3 className="text-gray-700 font-semibold mb-4">Open Roles</h3>
        <div className="space-y-4">
          {openRoles.map((role, i) => (
            <div key={i} className="flex justify-between items-center">
              <span className="font-medium text-gray-800">{role.title}</span>
              <span className="text-gray-500 text-sm">{role.applicants} applicants</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Hiring;
