'use client';
import { userData } from '@/app/components/userData';
import { useParams, useRouter } from 'next/navigation';
import React, { useMemo } from 'react';
import { IoArrowBackCircleOutline} from 'react-icons/io5';

const Profile = () => {
  const params = useParams();
  const router = useRouter();
  const detailsInfo = useMemo(() => {
    return userData.find(user => user.id === params.id);
  }, [params.id]);

  if (!detailsInfo) {
    return <div className="p-6 text-center text-gray-500">User not found</div>;
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div
        onClick={() => router.push('/dashboard/employee')}
        className="absolute top-4 left-4 cursor-pointer flex items-center space-x-2"
      >
        <IoArrowBackCircleOutline

          className="text-[35px] text-gray-600 hover:text-gray-800  transition"
          strokeWidth={0.5}
        />
      </div>

      <div className="w-full h-48 bg-gradient-to-r mt-[30px] from-red-400 via-purple-400 to-blue-500 rounded-t-xl"></div>

      <div className="max-w-5xl  px-6 -mt-16">
        <div className="items-start space-x-6">
          <img
            src={detailsInfo.image}
            alt={detailsInfo.name}
            className="w-45 h-45 rounded-full border-4 border-white shadow-md"
          />

          <div className="flex-1">
            <div className="flex justify-between">
              <div>

              <h2 className="text-2xl font-semibold text-gray-900">
                {detailsInfo.name}
              </h2>
              <p className="text-gray-600 mt-1">
                {detailsInfo.role} • {detailsInfo.department}
              </p>
              <p className="text-gray-500 text-sm">📍 Seoul, South Korea</p>

              <div className="flex items-center mt-3">
                {[...Array(4)].map((_, i) => (
                  <span key={i} className="text-yellow-400 text-lg">
                    ★
                  </span>
                ))}
                <span className="text-gray-300 text-lg">★</span>
                <span className="ml-2 text-gray-600 text-sm font-medium">
                  8.6
                </span>
              </div>
               <div className="mt-4 flex space-x-3">
              <button className="bg-blue-500 hover:cursor-pointer text-white px-6 py-3 rounded-lg shadow hover:bg-blue-600 transition">
                Contact
              </button>
              <button className="border px-4 py-2 rounded-lg shadow-sm hover:cursor-pointer hover:bg-gray-100 transition">
                More
              </button>
            </div>
              </div>


              <div className='relative'>
                <h3 className="text-[30px]  font-semibold text-gray-800">
                  Contact Information
                </h3>
                <div className="mt-3 space-y-2 text-sm text-gray-700">
                  <p>
                    <span className="font-medium">Phone:</span> +1 123 456 7890
                  </p>
                  <p>
                    <span className="font-medium">Address:</span> 525 E 68th
                    Street, New York, NY
                  </p>
                  <p>
                    <span className="font-medium">Email:</span>{' '}
                    hello@jeremyrose.com
                  </p>
                  <p>
                    <span className="font-medium">Website:</span>{' '}
                    www.jeremyrose.com
                  </p>
                </div>

                <h3 className="text-[30px]  font-semibold text-gray-800 mt-6">
                  Basic Information
                </h3>
                <div className="mt-3 space-y-2 text-sm text-gray-700">
                  <p>
                    <span className="font-medium">Birthday:</span> Unknown
                  </p>
                  <p>
                    <span className="font-medium">Gender:</span> Male/Female
                  </p>
                </div>
              </div>
            </div>

           
          </div>
        </div>
                    <hr className='mt-[20px] text-gray-600'/>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 px-2 py-8 mt-6  border-gray-200">
          <div>
            <h3 className="text-[30px] font-semibold text-gray-800">Skills</h3>
            <ul className="mt-3 grid grid-cols-2 gap-2 text-sm">
              {[
                'Branding',
                'UI/UX',
                'Web Design',
                'Packaging',
                'Print & Editorial',
              ].map(skill => (
                <li
                  key={skill}
                  className="px-2 py-1 bg-gray-100 rounded-md text-gray-700"
                >
                  {skill}
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
        </div>
      </div>
    </div>
  );
};

export default Profile;
