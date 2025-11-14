import React, { useState } from "react";
import p1 from "../../../assets/Images/p1.webp";
import p3 from "../../../assets/Images/p3.webp";
import p4 from "../../../assets/Images/p4.webp";
import p2 from "../../../assets/Images/p2.webp";

const categories = ["All", "Development", "Design"];

const portfolioItems = [
  { id: 1, category: "Development", image: p1 },
  { id: 2, category: "Design", image: p2 },
  { id: 3, category: "Development", image: p3 },
  { id: 4, category: "Development", image: p4 },
];

export const GraphicPort = () => {
  const [selectedCategory, setSelectedCategory] = useState("All");

  const filteredItems =
    selectedCategory === "All"
      ? portfolioItems
      : portfolioItems.filter((item) => item.category === selectedCategory);

  return (
    <section className=" px-6 bg-white" id="portfolio">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 max-w-7xl mx-auto">
        {filteredItems.map((item) => (
          <div
            key={item.id}
            className="group relative overflow-hidden shadow hover:shadow-xl transition-all duration-300 border border-gray-200"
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
