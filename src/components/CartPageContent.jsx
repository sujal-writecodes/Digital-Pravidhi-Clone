import React, { useState } from "react";
import { ShoppingCart, Search } from "lucide-react";

export const CartPageContent = () => {
  const [searchQuery, setSearchQuery] = useState("");

  const recentPosts = [
    "ITrady",
    "Nepali GPT",
    "ScanMenu",
    "HealthCamp",
    "Boost Your Website's Traffic-Dashain with SEO Strategy – Digital Pravidhi 2024",
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="flex flex-col lg:flex-row gap-8">
          <div className="flex-1">
            <div className=" p-8 text-center">
              <div className="flex justify-center mb-6">
                <div className="w-32 h-32 bg-gray-800 rounded-full flex items-center justify-center">
                  <div className="relative">
                    <div className="flex gap-3 mb-4">
                      <div className="w-3 h-3 bg-white rounded-full"></div>
                      <div className="w-3 h-3 bg-white rounded-full"></div>
                    </div>
                    <div className="w-16 h-1 bg-white rounded-full transform -rotate-12 ml-2"></div>
                  </div>
                </div>
              </div>

              <h2 className="text-2xl font-semibold text-gray-800 mb-8">
                Your cart is currently empty!
              </h2>

              <div className="flex justify-center gap-2 mb-12">
                <div className="w-2 h-2 bg-gray-300 rounded-full"></div>
                <div className="w-2 h-2 bg-gray-300 rounded-full"></div>
                <div className="w-2 h-2 bg-gray-300 rounded-full"></div>
              </div>

              <div>
                <h3 className="text-xl font-semibold text-gray-800 mb-4">
                  New in store
                </h3>
              </div>
            </div>
          </div>

          <div className="lg:w-100">
            <div className="bg-white shadow-sm p-6 mb-6">
              <h3 className="text-lg font-semibold text-gray-800 mb-4">
                Search
              </h3>
              <div className="flex gap-2">
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="flex-1 px-4 py-2 border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500"
                  placeholder="Search..."
                />
                <button className="px-6 py-2 bg-blue-500 text-white  hover:bg-blue-600 transition-colors">
                  SEARCH
                </button>
              </div>
            </div>

            <div className="bg-white shadow-sm p-6 mb-6">
              <h3 className="text-lg font-semibold text-gray-800 mb-4">
                Recent Posts
              </h3>
              <ul className="space-y-3">
                {recentPosts.map((post, index) => (
                  <li key={index}>
                    <a
                      href="#"
                      className="text-gray-700 hover:text-blue-500 transition-colors text-sm"
                    >
                      {post}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div className="bg-white shadow-sm p-6">
              <h3 className="text-lg font-semibold text-gray-800 mb-4">
                Recent Comments
              </h3>
              <p className="text-gray-500 text-sm">No comments to show.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
