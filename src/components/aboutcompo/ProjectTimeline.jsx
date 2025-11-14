import React from "react";
import { Check } from "lucide-react";
import p2 from "../../assets/Images/p2.webp";
import p3 from "../../assets/Images/p3.webp";
import p1 from "../../assets/Images/p1.webp";
import p4 from "../../assets/Images/p4.webp";

export const ProjectTimeline = () => {
  const projects = [
    {
      title: "HealthCamp CMS",
      description: "Complete CMS for the health campaigns across Nepal",
      bgImage: p2,
      titleColor: "text-[#F9A618]",
    },
    {
      title: "SCANMENU",
      description:
        "Complete Restaurant Management System for the small and large restaurants",
      bgImage: p3,
      titleColor: "text-[#F9A618]",
    },
    {
      title: "ITrady",
      description: "Signal Generation for all tradings (Stocks, Forex, Crypto)",
      bgImage: p1,
      titleColor: "text-[#F9A618]",
    },
    {
      title: "Nepali GPT",
      description: "AI-based Nepali Chatbots",
      bgImage: p4,
      titleColor: "text-[#F9A618]",
    },
  ];

  const phases = ["Research", "UI/UX", "Development", "Testing", "Deployment"];

  return (
    <div className="min-h-screen py-12 px-4 bg-linear-to-b from-gray-50 to-gray-100">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900 mb-2">
            Our Project Timeline
          </h1>
          <div className="w-20 h-1 bg-[#4292CF] mx-auto mb-10"></div>
          <p className="text-gray-500">Track Our Projects.</p>
        </div>

        <div className="space-y-10">
          {projects.map((project, idx) => (
            <div
              key={idx}
              className="relative rounded-2xl overflow-hidden shadow-2xl transform transition-transform duration-500 "
            >
              {/* Background image with fixed effect */}
              <div
                className="absolute inset-0 bg-cover bg-center bg-fixed transition-transform duration-4000 ease-out"
                style={{
                  backgroundImage: `url(${project.bgImage})`,
                }}
              />

              <div className="absolute inset-0 bg-linear-to-b from-black/80 via-black/70 to-black/80"></div>

              <div className="relative p-8 md:p-12 text-white z-10">
                <div className="text-center mb-8">
                  <h2
                    className={`text-2xl md:text-3xl font-semibold ${project.titleColor} mb-3`}
                  >
                    {project.title}
                  </h2>
                  <p className="text-gray-300 text-sm md:text-base max-w-2xl mx-auto">
                    {project.description}
                  </p>
                </div>

                <div className="flex flex-wrap items-center justify-center gap-3 md:gap-4 mb-8">
                  {phases.map((phase, phaseIdx) => (
                    <React.Fragment key={phaseIdx}>
                      <div className="flex items-center gap-2">
                        <div className="w-10 h-10 md:w-12 md:h-12 rounded-full bg-[#F9A618] flex items-center justify-center">
                          <Check
                            className="w-5 h-5 md:w-6 md:h-6 text-white"
                            strokeWidth={3}
                          />
                        </div>
                        <span className="text-white font-medium text-sm md:text-base">
                          {phase}
                        </span>
                      </div>

                      {phaseIdx < phases.length - 1 && (
                        <div className="hidden sm:flex items-center gap-1">
                          <div className="w-2 h-2 rounded-full bg-[#F9A618]"></div>
                          <div className="w-2 h-2 rounded-full bg-[#F9A618]"></div>
                        </div>
                      )}
                    </React.Fragment>
                  ))}
                </div>

                <div className="text-center">
                  <button className="bg-[#F9A618] hover:bg-[#f79d01] text-white font-semibold px-8 py-3 rounded-lg transition-colors duration-200 hover:cursor-pointer">
                    Learn More
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
