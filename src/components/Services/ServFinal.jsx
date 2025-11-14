import React from "react";
import { ChevronRight } from "lucide-react";
import gg from "../../assets/Images/comp.svg";

export const ServFinal = () => {
  return (
    <div className="min-h-scree py-16 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="grid md:grid-cols-2 gap-12 items-center px-4 md:px-8">
          <div className="flex justify-center px-4 md:px-6">
            <img
              src={gg}
              alt="Service illustration"
              className="max-w-full h-auto rounded-lg"
            />
          </div>

          <div className=" p-8 px-6 md:px-10">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              <span className="text-orange-400">Digitize</span> Your Business
              With Us
            </h2>

            <p className="text-gray-600 leading-relaxed text-lg mb-8">
              Digital Pravidhi is your trusted partner in the digital era,
              helping you transform and digitize your business with expertise
              and innovation. With our cutting-edge solutions and a commitment
              to excellence, we empower businesses to stay ahead in today’s
              fast-paced digital landscape.
              <br />
              <br />
              Our slogan,{" "}
              <span className="font-semibold">
                ‘DIGITIZED YOUR BUSINESS WITH US’
              </span>
              , reflects our dedication to providing tailored digital strategies
              and services that drive growth, efficiency, and success. Let us be
              your guiding force in navigating the digital realm and achieving
              unparalleled success.
            </p>

            <button className="bg-[#356B95] text-white font-semibold px-10 py-3 rounded-lg hover:bg-[#1869a6] transition-colors flex items-center gap-2">
              CONTACT NOW <ChevronRight size={20} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
