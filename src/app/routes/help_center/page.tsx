"use client";
import React, { useEffect, useState } from "react";
import { MessageCircle, Mail, Phone, Search } from "lucide-react";

const HelpCenter: React.FC = () => {
  const [search, setSearch] = useState("");
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    setTimeout(() => setVisible(true), 200); // trigger intro animation
  }, []);

  const faqs = [
    { q: "How do I reset my password?", a: "Go to settings → security and choose reset password." },
    { q: "How do I contact support?", a: "You can email us or start a live chat." },
    { q: "Can I change my subscription?", a: "Yes, under billing settings you can upgrade or downgrade anytime." },
  ];

  const categories = [
    { title: "Account", desc: "Manage your account settings and preferences." },
    { title: "Billing", desc: "Learn about invoices, refunds, and payment methods." },
    { title: "Technical", desc: "Get help with errors, bugs, and integrations." },
  ];

  return (
    <div className="absolute top-0 left-[20rem] right-0 p-8 bg-white min-h-[97vh] rounded-2xl mr-[30px] mt-[30px] text-black overflow-y-auto">
      {/* Header */}
      <div
        className={`flex flex-col items-center gap-4 transition-all duration-700 ${
          visible ? "opacity-100 translate-y-0" : "opacity-0 -translate-y-6"
        }`}
      >
        <h1 className="text-3xl font-bold">Help Center</h1>
        <p className="text-gray-500 text-center max-w-lg">
          Find answers to common questions, explore help articles, or get in touch with our support team.
        </p>
        <div className="flex items-center bg-gray-100 rounded-xl px-4 py-2 w-full max-w-md shadow">
          <Search className="w-5 h-5 text-gray-400" />
          <input
            type="text"
            placeholder="Search help topics..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="bg-transparent outline-none flex-1 px-2"
          />
        </div>
      </div>

      {/* Categories */}
      <div
        className={`grid grid-cols-1 md:grid-cols-3 gap-6 mt-10 transition-all duration-700 ${
          visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
        }`}
      >
        {categories.map((cat, i) => (
          <div
            key={i}
            className="p-6 bg-gray-50 rounded-2xl shadow hover:shadow-lg transition-transform duration-500 hover:-translate-y-1"
            style={{ transitionDelay: `${i * 150}ms` }}
          >
            <h3 className="font-semibold text-lg">{cat.title}</h3>
            <p className="text-gray-500 text-sm mt-2">{cat.desc}</p>
          </div>
        ))}
      </div>

      {/* FAQs */}
      <div
        className={`mt-12 transition-all duration-700 ${
          visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
        }`}
      >
        <h2 className="text-xl font-bold mb-6">Frequently Asked Questions</h2>
        <div className="space-y-4">
          {faqs.map((item, i) => (
            <div
              key={i}
              className="p-4 bg-white rounded-xl shadow cursor-pointer transition-all duration-500 hover:translate-x-2"
              style={{ transitionDelay: `${i * 120}ms` }}
            >
              <p className="font-semibold">{item.q}</p>
              <p className="text-gray-500 text-sm mt-1">{item.a}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Contact Options */}
      <div
        className={`mt-12 flex flex-col md:flex-row gap-6 transition-all duration-700 ${
          visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
        }`}
      >
        <div className="flex-1 flex items-center gap-3 bg-indigo-50 p-5 rounded-2xl hover:bg-indigo-100 transition-colors">
          <MessageCircle className="w-6 h-6 text-indigo-600" />
          <div>
            <p className="font-semibold">Live Chat</p>
            <p className="text-gray-500 text-sm">Chat with our support team instantly.</p>
          </div>
        </div>
        <div className="flex-1 flex items-center gap-3 bg-green-50 p-5 rounded-2xl hover:bg-green-100 transition-colors">
          <Mail className="w-6 h-6 text-green-600" />
          <div>
            <p className="font-semibold">Email Us</p>
            <p className="text-gray-500 text-sm">Get help within 24 hours via email.</p>
          </div>
        </div>
        <div className="flex-1 flex items-center gap-3 bg-yellow-50 p-5 rounded-2xl hover:bg-yellow-100 transition-colors">
          <Phone className="w-6 h-6 text-yellow-600" />
          <div>
            <p className="font-semibold">Call Support</p>
            <p className="text-gray-500 text-sm">Speak with a representative directly.</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HelpCenter;
