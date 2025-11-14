import React from "react";
import { ReactTyped } from "react-typed";
import { FaFigma, FaDraftingCompass, FaPhotoVideo } from "react-icons/fa";
import bg from "../../../assets/Images/Hero2.jpg";

export const GraphicDesignnn = () => {
  const services = [
    {
      icon: <FaFigma className="w-11 h-11 text-blue-400" />,
      title: "UI / UX Design",
      description:
        "We specialize in creating intuitive and visually appealing user interfaces (UI) and user experiences (UX) that enhance user engagement and satisfaction.",
    },
    {
      icon: <FaDraftingCompass className="w-11 h-11 text-blue-400" />,
      title: "Graphic Design",
      description:
        "Our expert graphic designers craft stunning visuals, including logos, branding materials, and marketing collateral, to elevate your brand and captivate your audience.",
    },
    {
      icon: <FaPhotoVideo className="w-11 h-11 text-blue-400" />,
      title: "Video Editing",
      description:
        "We offer professional video editing services, transforming raw footage into polished videos that effectively communicate your message and captivate your audience.",
    },
  ];

  return (
    <div className="min-h-screen">
      <div
        className="relative py-32 px-4 bg-cover bg-center"
        style={{
          backgroundImage: `linear-gradient(rgba(0,0,0,0.8), rgba(0,0,0,0.8)), url(${bg})`,
        }}
      >
        <div className="max-w-4xl mx-auto text-center text-white">
          <h1 className="text-5xl md:text-6xl font-bold mb-6">
            <span className="text-[#4292CF]">Graphic </span>
            <span className="text-[#4292CF]">Design </span>
          </h1>
          <p className="text-xl md:text-2xl mb-8">
            We Use{" "}
            <span className="text-orange-500 font-semibold">
              <ReactTyped
                strings={[
                  "PhotoShop",
                  "Illustrator",
                  "Premier Pro",
                  "Figma",
                  "Canva",
                ]}
                typeSpeed={100}
                backSpeed={50}
                loop
              />
            </span>{" "}
            Technology
          </p>
          <button className=" bg-[#F9A618] hover:bg-[#4292CF] text-white font-semibold px-8 py-4 rounded-full text-lg shadow-lg transform transition hover:scale-105 flex items-center gap-2 mx-auto">
            <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
              <path d="M20 4H4c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 14H4V8l8 5 8-5v10zm-8-7L4 6h16l-8 5z" />
            </svg>
            Book Consultant
          </button>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 mt-20 pb-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, index) => (
            <div
              key={index}
              className="bg-white border-2 border-blue-200 hover:border-blue-400 transition-all duration-300 p-8 text-center shadow-md hover:shadow-xl transform hover:-translate-y-2"
            >
              <div className="flex justify-center mb-4">{service.icon}</div>
              <h3 className="text-xl font-bold text-gray-800 mb-3">
                {service.title}
              </h3>
              <p className="text-gray-600 text-sm leading-relaxed">
                {service.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
