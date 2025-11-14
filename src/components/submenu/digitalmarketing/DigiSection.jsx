import React from "react";
import { ReactTyped } from "react-typed";
import { FaAppStoreIos, FaAndroid, FaCompressArrowsAlt } from "react-icons/fa";
import bg from "../../../assets/Images/Hero2.jpg";

export const DigiSection = () => {
  return (
    <>
      <div
        className="relative py-32 px-4 bg-cover bg-center"
        style={{
          backgroundImage: `linear-gradient(rgba(0,0,0,0.8), rgba(0,0,0,0.8)), url(${bg})`,
        }}
      >
        <div className="max-w-4xl mx-auto text-center text-white">
          <h1 className="text-5xl md:text-6xl font-bold mb-6">
            <span className="text-[#4292CF]">Digital Marketing / </span>
            <span className="text-[#4292CF]">Content</span>
          </h1>
          <p className="text-xl md:text-2xl mb-8">
            We Create{" "}
            <span className="text-orange-500 font-semibold">
              <ReactTyped
                strings={["High Ranked", "SEO"]}
                typeSpeed={100}
                backSpeed={50}
                loop
              />
            </span>{" "}
            Content
          </p>
          <button className=" bg-[#F9A618] hover:bg-[#4292CF] text-white font-semibold px-8 py-4 rounded-full text-lg shadow-lg transform transition hover:scale-105 flex items-center gap-2 mx-auto">
            <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
              <path d="M20 4H4c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 14H4V8l8 5 8-5v10zm-8-7L4 6h16l-8 5z" />
            </svg>
            Book Consultant
          </button>
        </div>
      </div>
    </>
  );
};
