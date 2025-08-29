'use client';
import React from 'react';
import { motion } from 'framer-motion';

export type User = {
  id: string;
  name: string;
  department: string;
  role: string;
  startDate: string;
  contractType: string;
  image: string;
};

type UsersProps = {
  data: User[];
  className?: string;
};

export const UserList: React.FC<UsersProps> = ({ data, className }) => {
  const getMedal = (index: number) => {
    if (index === 0) return '🥇';
    if (index === 1) return '🥈';
    if (index === 2) return '🥉';
    return null;
  };

  return (
    <div className={`space-y-3 ${className}`}>
      {data.map((user, index) => (
        <motion.div
          key={user.id}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3, delay: index * 0.1 }}
          whileHover={{ scale: 1.02 }}
          className="flex items-center rounded-xl border border-gray-200 bg-gradient-to-r from-gray-50 to-white p-3 shadow-sm hover:shadow-lg cursor-pointer"
        >
          <div className="flex items-center justify-center w-8 h-8 rounded-full bg-gray-200 font-bold text-gray-700">
            {getMedal(index) ?? index + 1}
          </div>
          <div className="flex items-center gap-3 flex-1 ml-3">
            <img
              src={user.image}
              alt={user.name}
              className="h-10 w-10 rounded-xl object-cover shadow"
            />
            <p className="font-medium text-gray-900">{user.name}</p>
          </div>
        </motion.div>
      ))}
    </div>
  );
};
