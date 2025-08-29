import Details from '../components/userData';
import React from 'react';
import { GoPeople } from 'react-icons/go';
import { IoFilterSharp } from 'react-icons/io5';
import { LuFilter } from 'react-icons/lu';
import { RiUserSearchLine } from 'react-icons/ri';
import EmployeeFormDialog from '@/app/components/add-user/page';

export default function EmployeeTable() {
  return (
    <div className="absolute top-0 left-[20rem] right-0 p-6 bg-[#f9fafc] min-h-[97vh] rounded-2xl mr-[30px] mt-[30px] flex flex-col gap-6">
      <div className="flex justify-between">
        <span>
          <h2 className="text-2xl font-semibold text-gray-900">Employee</h2>
          <p className="text-gray-600">View and Manage Employee</p>
        </span>
        <EmployeeFormDialog/>
      </div>

      <div className="rounded-lg border border-gray-200 pt-4 bg-[#f2f4f8] flex flex-col gap-6">
        <div className="flex flex-wrap items-center justify-between gap-4 border-b pt-4 pl-3 pr-3 border-gray-300 pb-4">
          <div className="flex items-center gap-2 text-gray-800 font-medium">
            <GoPeople
              className="text-[30px] border border-gray-400 bg-white rounded p-1"
              strokeWidth={0.5}
            />
            <span className="text-[20px] text-gray-600">
              Total Employee:{' '}
              <span className="text-gray-950 font-semibold">1285 persons</span>
            </span>
          </div>

          <div className="flex items-center gap-3">
            <div className="relative">
              <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-600">
                <RiUserSearchLine />
              </span>
              <input
                type="text"
                placeholder="Search payroll or name"
                className="pl-9 pr-20 py-2 border border-gray-400 rounded-lg focus:outline-none focus:ring-2 focus:ring-gray-600 text-black"
              />
            </div>

            <button className="flex cursor-pointer items-center gap-1 px-3 py-2 bg-white text-black rounded-lg border border-gray-400 hover:bg-gray-400 hover:text-white transition">
              <LuFilter /> Filter
            </button>

            <button className="flex cursor-pointer items-center gap-1 px-3 py-2 bg-white text-black rounded-lg border border-gray-400 hover:bg-gray-400 hover:text-white transition">
              <IoFilterSharp /> Sort
            </button>
          </div>
        </div>

        <div className="overflow-x-auto relative">
          <table className="w-full text-left text-sm text-gray-700 ">
            <thead className="border-b text-[16px] border-gray-200 bg-gray-100">
              <tr>
                <th className="px-4 py-2 w-1/4">Name</th>
                <th className="px-4 py-2">Payroll</th>
                <th className="px-4 py-2">Department</th>
                <th className="px-4 py-2">Role</th>
                <th className="px-4 py-2">Joining Date</th>
                <th className="px-4 py-2">Contract Type</th>
                <th className="px-4 py-2">Action</th>
              </tr>
            </thead>
            <Details />
          </table>
          <div className="pt-[60px] bg-white"></div>
        </div>
      </div>
    </div>
  );
}
