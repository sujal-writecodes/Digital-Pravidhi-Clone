import React from "react";
import cbann from "../../assets/Images/cbann.webp";
import { Link } from "react-router-dom";

export const ContactBanner = () => {
  return (
    <>
      <div className="relative py-24 px-4 overflow-hidden">
        <div className="absolute inset-0">
          <div
            className="absolute inset-0 bg-cover bg-center blur-sm brightness-50"
            style={{
              backgroundImage: `url(${cbann})`,
              backgroundPosition: "50% 20%",
            }}
          ></div>

          <div className="absolute inset-0 bg-black/60"></div>
        </div>

        <div className="relative max-w-6xl mx-auto text-center">
          <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-4 drop-shadow-lg">
            Feel <span className="text-[#F9A618]">Free</span> To Contact Us
          </h1>

          <p className="text-blue-300 text-lg font-medium">
            <Link
              to="/contacts"
              className="hover:text-[#F9A618] transition-colors duration-300"
            >
              / Contact
            </Link>
          </p>
        </div>
      </div>
    </>
  );
};
