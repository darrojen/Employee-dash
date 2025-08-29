'use client';
import { useRouter } from 'next/navigation';
import React, { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { BsThreeDotsVertical } from 'react-icons/bs';
import { MdCancel, MdOutlineDateRange } from 'react-icons/md';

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

function Modal({
  open,
  onClose,
  children,
  ariaLabel = 'Dialog',
}: {
  open: boolean;
  onClose: () => void;
  children: React.ReactNode;
  ariaLabel?: string;
}) {
  const [mounted, setMounted] = useState(false);
  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  if (!mounted || !open) return null;

  return createPortal(
    <div
      className="fixed inset-0 z-[9999] flex items-center justify-center"
      aria-label={ariaLabel}
      role="dialog"
      aria-modal="true"
    >
      <div className="absolute inset-0 bg-black/50" onClick={onClose} />
      <div className="relative z-[10000] w-full max-w-md rounded-2xl bg-white p-6 shadow-2xl">
        {children}
      </div>
    </div>,
    document.body
  );
}

function Toast({ message }: { message: string }) {
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);
  if (!mounted) return null;

  return createPortal(
    <div className="fixed bottom-5 right-5 z-[10000] rounded-lg bg-red-100 px-4 py-2 text-red-700 shadow-lg">
      {message}
    </div>,
    document.body
  );
}

export const Users: React.FC<UsersProps> = ({ data, className }) => {
  const [openMenu, setOpenMenu] = useState<string | null>(null);
  const [selectedUser, setSelectedUser] = useState<User | null>(null);
  const [notification, setNotification] = useState<string | null>(null);

  const toggleMenu = (id: string) => {
    setOpenMenu(openMenu === id ? null : id);
  };

  const openDetails = (user: User) => {
    setSelectedUser(user);
  };

  const handleEdit = (user: User) => {
    setSelectedUser(user);
    setOpenMenu(null);
  };

  const handleDelete = (user: User) => {
    setNotification(`${user.name} has been deleted!`);
    console.log(`User '#${user.id}' was deleted`);
    setOpenMenu(null);
    setTimeout(() => setNotification(null), 3000);
  };

  const router = useRouter();

  return (
    <>
      <tbody className={className}>
        {data.map((user, index) => (
          <tr
            key={user.id}
            className="relative cursor-pointer border-b border-gray-200 bg-white transition hover:bg-gray-100 text-black"
            onClick={() => router.push(`/dashboard/employee/${user.id}`)}
          >
            <td className="px-4 py-3">
              <div className="flex items-center gap-3">
                <img
                  src={user.image}
                  alt={user.name}
                  className="h-12 w-12 rounded-2xl object-cover"
                />
                <span className="font-semibold text-gray-800">{user.name}</span>
              </div>
            </td>

            <td className="px-4 py-3 text-gray-600">{user.id}</td>

            <td className="px-4 py-3">
              <div className="inline-flex items-center rounded-lg border border-gray-300 px-3 py-1">
                <span
                  className="mr-2 h-2 w-2 rounded-full"
                  style={{
                    backgroundColor: [
                      '#ef4444',
                      '#3b82f6',
                      '#10b981',
                      '#f59e0b',
                      '#6366f1',
                    ][index % 5],
                  }}
                />
                <span className="text-sm font-medium text-gray-700">
                  {user.department}
                </span>
              </div>
            </td>

            <td className="px-4 py-3 text-gray-700">{user.role}</td>

            <td className="px-4 py-3">
              <div className="flex items-center gap-2 text-gray-700">
                <MdOutlineDateRange className="text-gray-500" />
                <span>{user.startDate}</span>
              </div>
            </td>

            <td className="px-4 py-3">
              <span
                className={`inline-flex items-center rounded-lg px-3 py-1 text-sm font-medium
                  ${
                    user.contractType === 'Full-time'
                      ? 'bg-green-100 text-green-700'
                      : user.contractType === 'Part-time'
                      ? 'bg-purple-100 text-purple-700'
                      : user.contractType === 'Internship'
                      ? 'bg-pink-100 text-pink-700'
                      : user.contractType === 'Freelance'
                      ? 'bg-blue-100 text-blue-700'
                      : 'bg-gray-100 text-gray-600'
                  }`}
              >
                {user.contractType}
              </span>
            </td>

            <td
              className="relative px-4 py-3 text-center"
              onClick={e => e.stopPropagation()}
            >
              <button
                onClick={() => toggleMenu(user.id)}
                className="cursor-pointer rounded-full p-2 hover:bg-gray-200"
              >
                <BsThreeDotsVertical size={18} />
              </button>
              {openMenu === user.id && (
                <div className="absolute right-0 mt-2 w-36 rounded-md bg-white shadow-lg z-[9999] border border-gray-200">
                  <ul className="text-sm">
                    <li
                      className="cursor-pointer px-4 py-2 text-blue-600 hover:bg-blue-50"
                      onClick={() => handleEdit(user)}
                    >
                      Edit
                    </li>
                    <li
                      className="cursor-pointer px-4 py-2 text-red-600 hover:bg-red-50"
                      onClick={() => handleDelete(user)}
                    >
                      Delete
                    </li>
                  </ul>
                </div>
              )}
            </td>
          </tr>
        ))}
      </tbody>

      <Modal
        open={!!selectedUser}
        onClose={() => setSelectedUser(null)}
        ariaLabel="User details"
      >
        {selectedUser && (
          <div className="relative ">
            <button
              className="absolute right-0 top-0 -mr-1 -mt-1 text-[23px] rounded-full p-1 text-gray-500 hover:text-gray-800"
              onClick={() => setSelectedUser(null)}
              aria-label="Close"
            >
              <MdCancel className="cursor-pointer" />
            </button>

            <div className="mt-4 flex flex-col items-center gap-3">
              <img
                src={selectedUser.image}
                alt={selectedUser.name}
                className="h-20 w-20 rounded-full object-cover"
              />
              <h2 className="text-lg text-black font-semibold">
                {selectedUser.name}
              </h2>
              <p className="text-gray-600">{selectedUser.role}</p>
              <p className="text-gray-500">{selectedUser.department}</p>
              <p className="text-sm text-gray-500">
                Start Date: {selectedUser.startDate}
              </p>
              <span className="mt-2 rounded-lg bg-blue-100 px-3 py-1 text-sm font-medium text-blue-700">
                {selectedUser.contractType}
              </span>
            </div>
          </div>
        )}
      </Modal>

      {notification && <Toast message={notification} />}
    </>
  );
};

export default Users;
