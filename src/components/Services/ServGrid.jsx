import React from "react";
import {
  Code,
  Smartphone,
  Globe,
  PenTool,
  FileText,
  Users,
} from "lucide-react";

export const ServGrid = () => {
  const services = [
    {
      icon: <Code size={36} className="text-[#4292CF] mb-3" />,
      title: "Web Design/Development",
      desc: "We specialize in creating high-quality websites with great user interfaces and easy navigation. Using React.js, Next.js, Node.js, Nest.js, and Laravel, we ensure your website stands out and performs seamlessly.",
    },
    {
      icon: <Smartphone size={36} className="text-[#4292CF] mb-3" />,
      title: "App Development",
      desc: "Whether iOS, Android, or cross-platform apps, our team builds robust applications with exceptional user experiences. We also upgrade existing apps to keep them up-to-date.",
    },
    {
      icon: <Globe size={36} className="text-[#4292CF] mb-3" />,
      title: "Digital Marketing",
      desc: "Boost your business with effective digital marketing strategies designed to maximize online presence and engage your audience.",
    },
    {
      icon: <PenTool size={36} className="text-[#4292CF] mb-3" />,
      title: "Graphic Designing",
      desc: "From UI/UX to professional video editing, our graphic design services cover every aspect of visual branding.",
    },
    {
      icon: <FileText size={36} className="text-[#4292CF] mb-3" />,
      title: "Content Creation",
      desc: "We create compelling, high-ranking content that resonates with your audience across blogs, social media, and websites.",
    },
    {
      icon: <Users size={36} className="text-[#4292CF] mb-3" />,
      title: "On Demand Service",
      desc: "Need a service not listed? We customize offerings to meet your unique requirements.",
    },
  ];

  return (
    <div className="relative z-10 py-16 px-4 sm:px-8 md:px-20 bg-white/90 mt-12 rounded-lg shadow-lg">
      <div className="text-center mb-12">
        <h2 className="text-3xl md:text-4xl font-bold text-gray-900">
          Services
        </h2>
        <div className="mt-2 w-16 h-1 bg-[#4292CF] mx-auto"></div>
      </div>

      <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
        {services.map((service, idx) => (
          <div
            key={idx}
            className="border border-[#4292CF] flex flex-col justify-center items-center text-center p-6 sm:p-8 rounded-lg hover:shadow-xl hover:-translate-y-1 transition-all duration-300 hover:bg-white/60"
          >
            {service.icon}
            <h3 className="font-semibold text-lg sm:text-xl mb-2">
              {service.title}
            </h3>
            <p className="text-gray-600 text-sm sm:text-base leading-relaxed">
              {service.desc}
            </p>
          </div>
        ))}
      </div>

      <div className="text-center mt-10">
        <a
          href="/services"
          className="group text-[#ffa200] font-semibold text-lg transition hover:text-[#5fabe5] inline-block"
        >
          {"More >>".split("").map((char, index) => (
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
  );
};
