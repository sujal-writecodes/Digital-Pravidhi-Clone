import React from "react";
import { Calendar, User } from "lucide-react";
import b1 from "../../src/assets/Images/b1.webp";
import b2 from "../../src/assets/Images/b2.webp";
import b3 from "../../src/assets/Images/b3.webp";
import b4 from "../../src/assets/Images/b4.webp";

export const BlogPostsGrid = () => {
  const posts = [
    {
      id: 1,
      image: b1,
      title: "Boost Your Website's Traffic-Dashain with SEO Strategy...",
      author: "admin",
      date: "July 17, 2024",
      gradient: "from-yellow-400 to-orange-500",
    },
    {
      id: 2,
      image: b2,
      title: "Top Graphic Design Trends for Festive Branding...",
      author: "admin",
      date: "July 15, 2024",
      gradient: "from-purple-500 to-pink-500",
    },
    {
      id: 3,
      image: b3,
      title: "How to Plan an Effective Marketing Drive...",
      author: "admin",
      date: "July 11, 2024",
      badge: "VERIFIED",
      gradient: "from-blue-600 to-purple-600",
    },
    {
      id: 4,
      image: b4,
      title: "10 Creative Ways To Promote Your Brand...",
      author: "admin",
      date: "July 10, 2024",
      gradient: "from-orange-500 to-red-600",
    },
  ];

  return (
    <div className="min-h-screen bg-gray-50 py-12 px-4">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-3xl md:text-3xl font-bold text-gray-900 mb-2">
            Recent Posts
          </h1>
          <div className="w-20 h-1 bg-[#4292CF] mx-auto"></div>
        </div>

        {/* Posts Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {posts.map((post) => (
            <div
              key={post.id}
              className="bg-white shadow-md overflow-hidden hover:shadow-xl transition-shadow duration-300"
            >
              {/* Image Container */}
              <div className="relative h-48 overflow-hidden">
                <img
                  src={post.image}
                  alt={post.title}
                  className="w-full h-full object-cover hover:scale-110 transition-transform duration-300"
                />
                {post.badge && (
                  <div className="absolute top-4 left-4 bg-yellow-400 text-gray-900 text-xs font-bold px-3 py-1 rounded-full">
                    {post.badge}
                  </div>
                )}
              </div>

              {/* Content */}
              <div className="p-5">
                {/* Author and Date */}
                <div className="flex items-center gap-4 text-sm text-gray-500 mb-3">
                  <div className="flex items-center gap-1">
                    <div className="w-8 h-8 bg-gray-200 rounded-full flex items-center justify-center">
                      <User size={16} className="text-gray-600" />
                    </div>
                    <span>{post.author}</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Calendar size={14} />
                    <span>{post.date}</span>
                  </div>
                </div>

                {/* Title */}
                <h3 className="text-lg font-semibold text-gray-900 mb-3 line-clamp-2 hover:text-blue-600 transition-colors">
                  {post.title}
                </h3>

                {/* Read More */}
                <button className="text-blue-600 font-medium text-sm hover:text-blue-700 transition-colors">
                  Read More
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* More Button */}
        <div className="text-center mt-10">
          <a
            href="/services"
            className="group text-[#ffa200] font-semibold text-lg transition hover:text-[#5fabe5] inline-block"
          >
            {"More>>".split("").map((char, index) => (
              <span
                key={index}
                className="inline-block transition-transform duration-300 group-hover:rotate-12"
              >
                {char}
              </span>
            ))}
          </a>
        </div>
      </div>
    </div>
  );
};
