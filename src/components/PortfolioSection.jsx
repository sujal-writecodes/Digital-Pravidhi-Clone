import React, { useState } from "react";
import p1 from "../assets/Images/p1.webp";
import p2 from "../assets/Images/p2.webp";
import p3 from "../assets/Images/p3.webp";
import p4 from "../assets/Images/p4.webp";
import p5 from "../assets/Images/p5.webp";
import p6 from "../assets/Images/p6.webp";
import p7 from "../assets/Images/p7.webp";
import p8 from "../assets/Images/p8.webp";
import p9 from "../assets/Images/p9.webp";

const categories = ["All", "Development", "Design"];

const portfolioItems = [
  { id: 1, category: "Development", image: p1 },
  { id: 2, category: "Design", image: p2 },
  { id: 3, category: "Development", image: p3 },
  { id: 4, category: "Design", image: p4 },
  { id: 5, category: "Development", image: p5 },
  { id: 6, category: "Design", image: p6 },
  { id: 7, category: "Development", image: p7 },
  { id: 8, category: "Design", image: p8 },
  { id: 9, category: "Development", image: p9 },
];

export const PortfolioSection = () => {
  const [selectedCategory, setSelectedCategory] = useState("All");

  const filteredItems =
    selectedCategory === "All"
      ? portfolioItems
      : portfolioItems.filter((item) => item.category === selectedCategory);

  return (
    <section className="py-16 px-6 bg-white" id="portfolio">
      {/* Title */}
      <div className="text-center mb-12">
        <h2 className="text-3xl font-bold">Portfolio</h2>
        <div className="w-16 h-1 bg-[#4292CF] mx-auto mt-1 "></div>
      </div>

      {/* Category Filter */}
      <div className="flex justify-center space-x-6 mb-10">
        {categories.map((category) => (
          <button
            key={category}
            onClick={() => setSelectedCategory(category)}
            className={`px-4 py-2 font-semibold text-sm  transition-all ${
              selectedCategory === category
                ? "bg-[#F9A618] text-white shadow-md"
                : "text-gray-600 hover:cursor-pointer"
            }`}
          >
            {category}
          </button>
        ))}
      </div>

      {/* 3x3 Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
        {filteredItems.map((item) => (
          <div
            key={item.id}
            className="group relative overflow-hidden rounded-2xl shadow hover:shadow-xl transition-all duration-300 border border-gray-200"
          >
            <img
              src={item.image}
              alt={item.category}
              className="w-full h-64 object-cover group-hover:scale-105 transition-transform duration-500"
            />
            <div className="absolute inset-0 bg-black bg-opacity-40 opacity-0 group-hover:opacity-70 flex justify-center items-center text-white font-semibold text-lg transition-opacity duration-300">
              {item.category}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};
