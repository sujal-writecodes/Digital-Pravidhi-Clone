import React from "react";
import {
  Lightbulb,
  Paintbrush,
  Code2,
  MonitorCheck,
  Rocket,
} from "lucide-react";
import gg from "../../../assets/Images/undraw_personal-information_h7kf.svg";

export const HowWeBuild = () => {
  const processSteps = [
    {
      icon: <Lightbulb className="w-8 h-8" />,
      title: "Discovery and Planning",
      description:
        "Understanding your business goals and target audience and defining project scope, requirements, and timelines.",
    },
    {
      icon: <Paintbrush className="w-8 h-8" />,
      title: "Design and Prototyping",
      description:
        "Creating wireframes and mockups and developing intuitive and visually appealing designs.",
    },
    {
      icon: <Code2 className="w-8 h-8" />,
      title: "Development",
      description:
        "Coding the website using the latest technologies and implementing features and functionalities as per the project scope.",
    },
    {
      icon: <MonitorCheck className="w-8 h-8" />,
      title: "Testing and Quality Assurance",
      description:
        "Conducting thorough testing to identify and fix bugs and Ensuring optimal performance across all devices and browsers.",
    },
    {
      icon: <Rocket className="w-8 h-8" />,
      title: "Deployment and Maintenance",
      description:
        "Launching the website and monitoring its performance and Providing ongoing maintenance and support.",
    },
  ];

  return (
    <div className="bg-white px-4">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-xl md:text-5xl font-semibold mb-16">
          <span className="text-gray-900">How We </span>
          <span className="text-[#F9A618]">Build</span>
        </h2>

        <div className="grid lg:grid-cols-2 gap-12 items-start">
          <div className="relative">
            <div
              className="absolute left-8 top-16 bottom-0 w-0.5 border-l-2 border-dashed border-gray-300"
              style={{ height: "calc(100% - 120px)" }}
            ></div>

            <div className="space-y-8">
              {processSteps.map((step, index) => (
                <div key={index} className="flex gap-6 relative">
                  <div className="shrink-0 w-16 h-16 bg-[#37368E] rounded-full flex items-center justify-center text-white z-10 shadow-lg">
                    {step.icon}
                  </div>

                  <div className="flex-1 pt-2">
                    <h3 className="text-xl font-bold text-gray-900 mb-2">
                      {step.title}
                    </h3>
                    <p className="text-gray-600 leading-relaxed">
                      {step.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="flex items-center justify-center lg:sticky lg:top-24">
            <div className="w-full max-w-md">
              <img
                src={gg}
                alt="Development Process Illustration"
                className="w-full h-auto"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
