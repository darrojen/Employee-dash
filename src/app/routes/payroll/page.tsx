"use client";
import React, { useState } from "react";
import { motion } from "framer-motion";
import { FaMoneyBillWave, FaCheckCircle, FaTimesCircle, FaClock } from "react-icons/fa";

type Employee = {
  id: number;
  name: string;
  role: string;
  salary: number;
  status: "Paid" | "Pending" | "Overdue";
  lastPayment: string;
};

const Payroll: React.FC = () => {
  const [employees] = useState<Employee[]>([
    { id: 1, name: "Alice Johnson", role: "Frontend Dev", salary: 3500, status: "Paid", lastPayment: "Aug 15, 2025" },
    { id: 2, name: "Michael Chen", role: "UI/UX Designer", salary: 3200, status: "Pending", lastPayment: "—" },
    { id: 3, name: "Sophia Lee", role: "Backend Engineer", salary: 4000, status: "Paid", lastPayment: "Aug 10, 2025" },
    { id: 4, name: "David Kim", role: "Data Scientist", salary: 4500, status: "Overdue", lastPayment: "Jul 01, 2025" },
    { id: 5, name: "Emma Brown", role: "Product Manager", salary: 5000, status: "Pending", lastPayment: "—" },
  ]);

  const statusBadge = (status: Employee["status"]) => {
    switch (status) {
      case "Paid":
        return (
          <span className="flex items-center gap-1 px-3 py-1 rounded-full text-sm font-medium bg-green-100 text-green-700">
            <FaCheckCircle /> Paid
          </span>
        );
      case "Pending":
        return (
          <span className="flex items-center gap-1 px-3 py-1 rounded-full text-sm font-medium bg-yellow-100 text-yellow-700">
            <FaClock /> Pending
          </span>
        );
      case "Overdue":
        return (
          <span className="flex items-center gap-1 px-3 py-1 rounded-full text-sm font-medium bg-red-100 text-red-700">
            <FaTimesCircle /> Overdue
          </span>
        );
    }
  };

  return (
    <div className="absolute top-0 left-[20rem] right-0 p-8 bg-gradient-to-br from-gray-50 to-gray-100 min-h-[97vh] rounded-2xl mr-[30px] mt-[30px] text-black">
      <motion.h2
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="text-3xl font-bold mb-8 flex items-center gap-3 bg-gradient-to-r from-green-500 to-emerald-400 bg-clip-text text-transparent drop-shadow-sm"
      >
        <FaMoneyBillWave className="text-green-500" /> Payroll Management
      </motion.h2>

      <div className="overflow-x-auto">
        <table className="w-full border-separate border-spacing-0 rounded-2xl shadow-lg bg-white/80 backdrop-blur-md overflow-hidden">
          <thead className="bg-gradient-to-r from-gray-100 to-gray-50 text-gray-700">
            <tr>
              <th className="p-4 text-left">Employee</th>
              <th className="p-4 text-left">Role</th>
              <th className="p-4 text-left">Salary ($)</th>
              <th className="p-4 text-left">Status</th>
              <th className="p-4 text-left">Last Payment</th>
            </tr>
          </thead>
          <tbody>
            {employees.map((emp, i) => (
              <motion.tr
                key={emp.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: i * 0.1 }}
                whileHover={{ scale: 1.02, backgroundColor: "rgba(243,244,246,0.6)" }}
                className="transition rounded-xl"
              >
                <td className="p-4 font-semibold text-gray-800">{emp.name}</td>
                <td className="p-4 text-gray-500">{emp.role}</td>
                <td className="p-4 font-bold text-gray-700">${emp.salary.toLocaleString()}</td>
                <td className="p-4">{statusBadge(emp.status)}</td>
                <td className="p-4 text-gray-500">{emp.lastPayment}</td>
              </motion.tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default Payroll;
