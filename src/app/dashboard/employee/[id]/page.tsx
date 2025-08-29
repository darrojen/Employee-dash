import Profile from '@/app/components/profile';
import React from 'react';

const Details = () => {
  return (
    <div className="absolute top-0 left-[20rem] right-0 p-8 bg-[#f9fafc] min-h-[97vh] rounded-2xl mr-[30px] mt-[30px] text-black flex flex-col gap-8">
      <Profile />
    </div>
  );
};

export default Details;
