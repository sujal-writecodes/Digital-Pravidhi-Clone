import React from "react";
import digi from "../../../assets/Images/digi.webp";

export const DigiFinal = () => {
  return (
    <div className="relative px-4 sm:px-6 md:px-8 lg:px-16 py-16 md:py-24">
      <div className="max-w-7xl mx-auto">
        {" "}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          {/* Illustration */}
          <div className="flex justify-center md:justify-end relative md:-translate-y-8 lg:-translate-y-16 transition-transform duration-500">
            <img
              src={digi}
              alt="Service illustration"
              className="w-full max-w-sm sm:max-w-md md:max-w-lg h-auto shadow-lg"
            />
          </div>

          <div className="px-2 sm:px-4 md:px-8 lg:px-10 relative md:-translate-y-4 lg:-translate-y-8">
            <h4 className="text-sm text-orange-500 font-semibold mb-2 text-center md:text-left">
              Why Digital Pravidhi?
            </h4>

            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-900 mb-6 leading-tight text-center md:text-left">
              We Provide Both Digital Marketing and Content Creation
            </h2>

            <p className="text-gray-700 leading-relaxed text-base mb-8 text-justify">
              Welcome to Digital Pravidhi Pvt. Ltd., where we merge the power of
              content as the king of your digital palace with effective
              marketing strategies. We specialize in content creation and
              digital marketing, crafting compelling content tailored to
              resonate with your audience and utilizing cutting-edge strategies
              to boost your online visibility. With our customer-centric
              approach and focus on delivering tangible results, we’re committed
              to elevating your brand’s digital presence. Contact us today to
              learn more about our services and take your business to the next
              level.
            </p>

            <div className="flex justify-center md:justify-start">
              <button className="bg-[#7DB4DE] hover:bg-[#FBC260] text-white font-semibold px-8 sm:px-10 py-3 rounded-lg transition-colors flex items-center gap-2 shadow-md hover:shadow-lg">
                HIRE NOW
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
