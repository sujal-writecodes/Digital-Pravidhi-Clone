import React from "react";
import {
  Calendar,
  User,
  MessageSquare,
  FolderOpen,
  ArrowRight,
} from "lucide-react";
import p1 from "../assets/Images/p1.webp";
import p2 from "../assets/Images/p2.webp";
import p3 from "../assets/Images/p3.webp";
import p4 from "../assets/Images/p4.webp";
import b1 from "../assets/Images/b1.webp";
import b2 from "../assets/Images/b2.webp";
import b3 from "../assets/Images/b3.webp";
import b4 from "../assets/Images/b4.webp";
import lg from "../assets/Images/2lblog.webp";
import llg from "../assets/Images/lblog.webp";

export const BlogPostsFinal = () => {
  const posts = [
    {
      id: 1,
      image: p1,
      title: "ITrady",
      author: "admin",
      date: "April 19, 2025",
      type: "CaseStudy",
      comments: 0,
    },
    {
      id: 2,
      image: p4,
      title: "Nepali GPT",
      author: "admin",
      date: "April 19, 2025",
      type: "CaseStudy",
      comments: 0,
    },
    {
      id: 3,
      image: p3,
      title: "ScanMenu",
      author: "admin",
      date: "April 19, 2025",
      type: "CaseStudy",
      comments: 0,
    },
    {
      id: 4,
      image: p2,
      title: "HealthCamp",
      author: "admin",
      date: "April 19, 2025",
      type: "CaseStudy",
      comments: 0,
    },
    {
      id: 5,
      image: b1,
      title:
        "Boost Your Website's Traffic This Dashain with SEO Strategy - Digital Pravidhi 2024",
      subtitle: "Boost Your Website's Traffic This Dashain with SEO Strategy",
      description:
        "Boost Your Website's Traffic-Dashain with SEO Strategy 2024 is a prime opportunity for businesses to drive traffic and increase sales by optimizing their...",
      author: "admin",
      date: "July 17, 2024",
      type: "Blogs",
      comments: 0,
    },
    {
      id: 6,
      image: b2,
      title:
        "Top Graphic Design Trends for Festive Branding in 2024 – A Digital Pravidhi",
      subtitle: "Top Graphic Design Trends for Festive Branding in 2024",
      description:
        "Top Graphic Design Trends for Festive Branding in 2024 Festive branding is a powerful way to connect with your audience, especially during major festivals like Dashain, Tihar, and Chhath. At...",
      author: "admin",
      date: "July 15, 2024",
      type: "Blogs",
      comments: 0,
    },
    {
      id: 7,
      image: b3,
      title: "Effective Marketing Drive for Dashain 2024 – Digital Pravidhi",
      subtitle: "Effective Marketing Drive for Dashain 2024",
      description:
        "How to Plan an Effective Marketing Drive for Dashain 2024 and Tihar? Dashain and Tihar are two of the biggest festivals in Nepal, presenting a golden opportunity for businesses to…",
      author: "admin",
      date: "July 11, 2024",
      type: "Blogs",
      comments: 0,
    },
    {
      id: 8,
      image: b4,
      title:
        "10 Creative Ways To Promote Your Brand In Tihar Festival – Digital Pravidhi",
      subtitle: "10 Creative Ways To Promote Your Brand In Tihar Festival",
      description:
        "10 Creative Ways To Promote Your Brand In Tihar Festival Tihar, the festival of lights, is the perfect time to boost your brand’s visibility and connect with your audience. At…",
      author: "admin",
      date: "July 10, 2024",
      type: "Blogs",
      comments: 0,
    },
    {
      id: 9,
      image: lg,
      title: "Effective Marketing Drive for Dashain 2024 – Digital Pravidhi",
      subtitle: "Digital Marketing Campaign for Tihar 2024",
      description:
        "The Ultimate Digital Marketing Campaign for Tihar 2024, Creative Way To Promote Your Brand Dashain and Tihar are two of the biggest festivals in Nepal, presenting a golden opportunity for…",
      author: "admin",
      date: "July 11, 2024",
      type: "Blogs",
      comments: 0,
    },
    {
      id: 10,
      image: llg,
      title:
        "Best Digital Marketing Ideas for Business in Dashain 2024 -A Plan by Digital Pravidhi",
      subtitle: "Best Digital Marketing Ideas for Business in Dashain 2024",
      description:
        "Best Digital Marketing Ideas for Business in Dashain 2024 Dashain 2024 is, therefore, a golden opportunity for business to connect with the customers and hence increase sales. Here at Digital…",
      author: "admin",
      date: "July 10, 2024",
      type: "Blogs",
      comments: 0,
    },
  ];

  return (
    <div className="min-h-screen bg-gray-50 py-12 px-4">
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {posts.map((post) => (
            <div
              key={post.id}
              className="bg-white shadow-sm hover:shadow-lg transition-shadow duration-300 overflow-hidden flex flex-col"
            >
              <div className="relative h-48 overflow-hidden">
                <img
                  src={post.image}
                  alt={post.title}
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                />
              </div>

              <div className="p-5 flex flex-col grow">
                {post.subtitle && (
                  <div className="text-xs text-gray-500 mb-2">
                    {post.subtitle}
                  </div>
                )}

                <h3 className="text-base font-bold text-gray-900 mb-3 leading-tight hover:text-blue-600 transition-colors cursor-pointer">
                  {post.title}
                </h3>

                {post.description && (
                  <p className="text-sm text-gray-600 mb-4 line-clamp-3">
                    {post.description}
                  </p>
                )}

                <div className="flex items-center gap-3 text-xs text-gray-600 mb-4 flex-wrap">
                  <div className="flex items-center gap-1">
                    <User size={14} className="text-gray-500" />
                    <span>{post.author}</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Calendar size={14} className="text-gray-500" />
                    <span>{post.date}</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <FolderOpen size={14} className="text-gray-500" />
                    <span>{post.type}</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <MessageSquare size={14} className="text-gray-500" />
                    <span>{post.comments} Comments</span>
                  </div>
                </div>

                <div className="mt-auto">
                  <a
                    href="#"
                    className="inline-block text-sm font-semibold text-gray-900 hover:text-blue-600 transition-colors underline"
                  >
                    Continue Reading &gt;
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="flex justify-end mt-10">
          <button className="flex items-center gap-2 px-6 py-2 text-gray-500 font-semibold rounded-md hover:text-[#007AC5] transition-colors duration-300">
            Older Posts <ArrowRight />
          </button>
        </div>
      </div>
    </div>
  );
};
