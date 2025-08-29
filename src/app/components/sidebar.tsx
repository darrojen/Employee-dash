import React from 'react';
import { AiOutlineUserAdd } from 'react-icons/ai';
import { FaRegClock } from 'react-icons/fa';
import { FiHelpCircle } from 'react-icons/fi';
import { GoPeople } from 'react-icons/go';
import { HiOutlineBanknotes } from 'react-icons/hi2';
import { LuChartNoAxesCombined, LuFileSymlink } from 'react-icons/lu';
import { RiCalendarScheduleLine } from 'react-icons/ri';
import { RxDashboard } from 'react-icons/rx';
import { SlSettings } from 'react-icons/sl';
import { HiSelector } from 'react-icons/hi';
import Link from 'next/link';

export default function Sidebar() {
  return (
    <>
      <div className="  fixed flex flex-col text-gray-950 h-[calc(100vh-2rem)] w-full max-w-[20rem] pt-[20px] px-4 pb-4 ">
        <div className="pt-[15px]">
          <div className="flex items-center gap-[25px] mb-4 w-[230px] rounded-xl bg-white  p-[10px]">
            <img
              className="w-14 h-14 rounded-xl border border-gray-200 object-cover"
              src="/img/favicon.png"
              alt="logo"
            />
            <span>
              <h3 className="text-[25px] font-semibold">Darlo</h3>
              <p className="text-[12px]">darl@gmail.com</p>
            </span>
            <HiSelector className="cursor-pointer hover:text-[30px]" />
          </div>
          <h5 className="block antialiased tracking-normal font-sans text-lg font-medium leading-snug text-gray-900 mb-0.5">
            Main Menu
          </h5>
        </div>

        <nav className="flex flex-col gap-1 min-w-[240px] p-2 font-sans text-base font-normal text-gray-700">
          <Link href="/routes/dashboard">
            <div
              tabIndex={0}
              className="flex items-center w-full p-3 rounded-lg text-start leading-tight transition-all 
            hover:bg-blue-50 hover:bg-opacity-80 focus:bg-blue-50 focus:bg-opacity-80 
            active:bg-gray-50 active:bg-opacity-80 hover:text-blue-900 focus:text-blue-900 
            active:text-blue-900 outline-none"
            >
              <div className="grid place-items-center mr-4">
                <RxDashboard />
              </div>
              Dashboard
            </div>
          </Link>
          <Link href="/dashboard/employee">
            <div
              tabIndex={0}
              className="flex items-center w-full p-3 rounded-lg text-start leading-tight transition-all 
            hover:bg-blue-50 hover:bg-opacity-80 focus:bg-blue-50 focus:bg-opacity-80 
            active:bg-blue-50 active:bg-opacity-80 hover:text-blue-900 focus:text-blue-900 
            active:text-blue-900 outline-none"
            >
              <div className="grid place-items-center mr-4">
                <GoPeople />
              </div>
              Employee
            </div>
          </Link>
          <Link href="/routes/hiring">
            <div
              tabIndex={0}
              className="flex items-center w-full p-3 rounded-lg text-start leading-tight transition-all 
            hover:bg-blue-50 hover:bg-opacity-80 focus:bg-blue-50 focus:bg-opacity-80 
            active:bg-blue-50 active:bg-opacity-80 hover:text-blue-900 focus:text-blue-900 
            active:text-blue-900 outline-none"
            >
              <div className="grid place-items-center mr-4">
                <AiOutlineUserAdd />
              </div>
              Hiring
            </div>
          </Link>
          <Link href="/routes/payroll">
            <div
              tabIndex={0}
              className="flex items-center w-full p-3 rounded-lg text-start leading-tight transition-all 
            hover:bg-blue-50 hover:bg-opacity-80 focus:bg-blue-50 focus:bg-opacity-80 
            active:bg-blue-50 active:bg-opacity-80 hover:text-blue-900 focus:text-blue-900 
            active:text-blue-900 outline-none"
            >
              <div className="grid place-items-center mr-4">
                <HiOutlineBanknotes />
              </div>
              Payroll
            </div>
          </Link>
          <Link href="/routes/performance">
            <div
              tabIndex={0}
              className="flex items-center w-full p-3 rounded-lg text-start leading-tight transition-all 
            hover:bg-blue-50 hover:bg-opacity-80 focus:bg-blue-50 focus:bg-opacity-80 
            active:bg-blue-50 active:bg-opacity-80 hover:text-blue-900 focus:text-blue-900 
            active:text-blue-900 outline-none"
            >
              <div className="grid place-items-center mr-4">
                <LuChartNoAxesCombined />
              </div>
              Performance
            </div>
          </Link>
          <Link href="/routes/attendance">
            <div
              tabIndex={0}
              className="flex items-center w-full p-3 rounded-lg text-start leading-tight transition-all 
            hover:bg-blue-50 hover:bg-opacity-80 focus:bg-blue-50 focus:bg-opacity-80 
            active:bg-blue-50 active:bg-opacity-80 hover:text-blue-900 focus:text-blue-900 
            active:text-blue-900 outline-none"
            >
              <div className="grid place-items-center mr-4">
                <FaRegClock />
              </div>
              Attendance
            </div>
          </Link>
          <Link href="/routes/files">
            <div
              tabIndex={0}
              className="flex items-center w-full p-3 rounded-lg text-start leading-tight transition-all 
            hover:bg-blue-50 hover:bg-opacity-80 focus:bg-blue-50 focus:bg-opacity-80 
            active:bg-blue-50 active:bg-opacity-80 hover:text-blue-900 focus:text-blue-900 
            active:text-blue-900 outline-none"
            >
              <div className="grid place-items-center mr-4">
                <LuFileSymlink />
              </div>
              Files
            </div>
          </Link>
          <Link href="/routes/schedule">
            <div
              tabIndex={0}
              className="flex items-center w-full p-3 rounded-lg text-start leading-tight transition-all 
            hover:bg-blue-50 hover:bg-opacity-80 focus:bg-blue-50 focus:bg-opacity-80 
            active:bg-blue-50 active:bg-opacity-80 hover:text-blue-900 focus:text-blue-900 
            active:text-blue-900 outline-none"
            >
              <div className="grid place-items-center mr-4">
                <RiCalendarScheduleLine />
              </div>
              Schedule
            </div>
          </Link>

          <div className="pt-[15px]">
            <h5 className="block antialiased tracking-normal font-sans text-lg font-medium leading-snug text-gray-900 mb-0.5">
              Preference
            </h5>
          </div>

          <Link href="/routes/help_center">
            <div
              tabIndex={0}
              className="flex items-center w-full p-3 rounded-lg text-start leading-tight transition-all 
            hover:bg-blue-50 hover:bg-opacity-80 focus:bg-blue-50 focus:bg-opacity-80 
            active:bg-blue-50 active:bg-opacity-80 hover:text-blue-900 focus:text-blue-900 
            active:text-blue-900 outline-none"
            >
              <div className="grid place-items-center mr-4">
                <FiHelpCircle />
              </div>
              Help Center
            </div>
          </Link>

          <Link href="/routes/settings">
            <div
              tabIndex={0}
              className="flex items-center w-full p-3 rounded-lg text-start leading-tight transition-all 
            hover:bg-blue-50 hover:bg-opacity-80 focus:bg-blue-50 focus:bg-opacity-80 
            active:bg-blue-50 active:bg-opacity-80 hover:text-blue-900 focus:text-blue-900 
            active:text-blue-900 outline-none"
            >
              <div className="grid place-items-center mr-4">
                <SlSettings />
              </div>
              Settings
            </div>
          </Link>
        </nav>
      </div>

      <div className="w-full pt-5 px-4 mb-8 mx-auto"></div>
    </>
  );
}
