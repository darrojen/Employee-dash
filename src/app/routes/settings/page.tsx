"use client";
import React, { useEffect, useState } from "react";
import {
  Bell,
  Shield,
  User,
  Moon,
  Globe,
  Key,
  CreditCard,
  Trash2,
} from "lucide-react";

const Settings: React.FC = () => {
  const [visible, setVisible] = useState(false);
  const [darkMode, setDarkMode] = useState(false);
  const [notifications, setNotifications] = useState(true);
  const [language, setLanguage] = useState("English");
  const [twoFactor, setTwoFactor] = useState(false);

  useEffect(() => {
    setTimeout(() => setVisible(true), 200);
  }, []);

  const SectionCard = ({
    children,
    delay,
  }: {
    children: React.ReactNode;
    delay?: number;
  }) => (
    <div
      className={`p-6 bg-gray-50 rounded-2xl shadow-lg transform transition-all duration-700 hover:scale-[1.02] hover:shadow-xl ${
        visible
          ? "opacity-100 translate-y-0"
          : "opacity-0 translate-y-6"
      }`}
      style={{ transitionDelay: `${delay || 0}ms` }}
    >
      {children}
    </div>
  );

  return (
    <div className="absolute top-0 left-[20rem] right-0 p-8 bg-white min-h-[97vh] rounded-2xl mr-[30px] mt-[30px] text-black overflow-y-auto">
      <div
        className={`transition-all duration-700 ${
          visible ? "opacity-100 translate-y-0" : "opacity-0 -translate-y-6"
        }`}
      >
        <h1 className="text-3xl font-bold">Settings ⚙️</h1>
        <p className="text-gray-500 mt-1">
          Manage your account, privacy, appearance, and more.
        </p>
        <div
          className={`h-[2px] w-16 bg-blue-600 rounded mt-3 transition-all duration-700 ${
            visible ? "opacity-100 w-32" : "opacity-0 w-0"
          }`}
        />
      </div>

      <div className="mt-10 space-y-6">
        <SectionCard delay={100} >
          <div className="flex items-center gap-3 mb-4">
            <User className="w-6 h-6 text-blue-600" />
            <h2 className="text-lg font-semibold">Account</h2>
          </div>
          <p className="text-gray-500 text-sm">
            Update your profile details, email, and password.
          </p>
        </SectionCard>

        <SectionCard delay={200}>
          <div className="flex items-center gap-3 mb-4">
            <Shield className="w-6 h-6 text-red-600" />
            <h2 className="text-lg font-semibold">Privacy</h2>
          </div>
          <p className="text-gray-500 text-sm">
            Control your visibility and manage data permissions.
          </p>
        </SectionCard>

        <SectionCard delay={300}>
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <Bell className="w-6 h-6 text-yellow-600" />
              <h2 className="text-lg font-semibold">Notifications</h2>
            </div>
            <label className="relative inline-flex items-center cursor-pointer">
              <input
                type="checkbox"
                checked={notifications}
                onChange={() => setNotifications(!notifications)}
                className="sr-only peer"
              />
              <div className="w-11 h-6 bg-gray-300 peer-checked:bg-yellow-500 rounded-full peer transition-colors"></div>
              <span className="absolute left-1 top-1 w-4 h-4 bg-white rounded-full transition-all peer-checked:translate-x-5"></span>
            </label>
          </div>
          <p className="text-gray-500 text-sm mt-2">
            Turn push notifications on or off.
          </p>
        </SectionCard>

        <SectionCard delay={400}>
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <Moon className="w-6 h-6 text-indigo-600" />
              <h2 className="text-lg font-semibold">Dark Mode</h2>
            </div>
            <label className="relative inline-flex items-center cursor-pointer">
              <input
                type="checkbox"
                checked={darkMode}
                onChange={() => setDarkMode(!darkMode)}
                className="sr-only peer"
              />
              <div className="w-11 h-6 bg-gray-300 peer-checked:bg-indigo-500 rounded-full peer transition-colors"></div>
              <span className="absolute left-1 top-1 w-4 h-4 bg-white rounded-full transition-all peer-checked:translate-x-5"></span>
            </label>
          </div>
          <p className="text-gray-500 text-sm mt-2">
            Switch between light and dark themes.
          </p>
        </SectionCard>

        <SectionCard delay={500}>
          <div className="flex items-center gap-3 mb-4">
            <Globe className="w-6 h-6 text-green-600" />
            <h2 className="text-lg font-semibold">Language</h2>
          </div>
          <select
            value={language}
            onChange={(e) => setLanguage(e.target.value)}
            className="border rounded-lg px-3 py-2 w-40 outline-none"
          >
            <option>English</option>
            <option>Spanish</option>
            <option>French</option>
            <option>German</option>
          </select>
          <p className="text-gray-500 text-sm mt-2">
            Choose your preferred language.
          </p>
        </SectionCard>

        <SectionCard delay={600}>
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <Key className="w-6 h-6 text-purple-600" />
              <h2 className="text-lg font-semibold">Two-Factor Authentication</h2>
            </div>
            <label className="relative inline-flex items-center cursor-pointer">
              <input
                type="checkbox"
                checked={twoFactor}
                onChange={() => setTwoFactor(!twoFactor)}
                className="sr-only peer"
              />
              <div className="w-11 h-6 bg-gray-300 peer-checked:bg-purple-500 rounded-full peer transition-colors"></div>
              <span className="absolute left-1 top-1 w-4 h-4 bg-white rounded-full transition-all peer-checked:translate-x-5"></span>
            </label>
          </div>
          <p className="text-gray-500 text-sm mt-2">
            Add an extra layer of security to your account.
          </p>
        </SectionCard>

        <SectionCard delay={700}>
          <div className="flex items-center gap-3 mb-4">
            <CreditCard className="w-6 h-6 text-pink-600" />
            <h2 className="text-lg font-semibold">Subscription</h2>
          </div>
          <p className="text-gray-500 text-sm">
            You are currently on the <b>Pro Plan</b>.
          </p>
          <button className="mt-3 px-4 py-2 bg-pink-600 text-white rounded-lg hover:bg-pink-700 transition-all">
            Manage Plan
          </button>
        </SectionCard>

        <SectionCard delay={800}>
          <div className="flex items-center gap-3 mb-4">
            <Trash2 className="w-6 h-6 text-red-600" />
            <h2 className="text-lg font-semibold text-red-600">Danger Zone</h2>
          </div>
          <p className="text-gray-500 text-sm">
            Permanently delete your account and all associated data.
          </p>
          <button className="mt-3 px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-all">
            Delete Account
          </button>
        </SectionCard>
      </div>
    </div>
  );
};

export default Settings;
