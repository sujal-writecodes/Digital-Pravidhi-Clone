import React from "react";
import {
  BarChart3,
  Clock,
  ShieldCheck,
  Code,
  Smartphone,
  Globe,
  PenTool,
  FileText,
  Users,
} from "lucide-react";
import servicesbg from "../../assets/Images/Services.webp";

export const ServicesSection = () => {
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
    <section
      className="relative bg-cover bg-center bg-fixed"
      style={{ backgroundImage: `url(${servicesbg})` }}
    >
      {/* Overlay */}
      <div className="absolute inset-0 bg-black/50"></div>

      {/* ===== Top Boxes ===== */}
      <div className="relative z-10 grid grid-cols-1 md:grid-cols-3 text-center text-white">
        <div className="flex flex-col items-center justify-center p-8 bg-black">
          <BarChart3 className="text-blue-400 mb-2" size={28} />
          <h3 className="font-bold text-lg mb-1">Business Growth</h3>
          <p className="text-sm text-gray-300 max-w-xs">
            Grow your business with our services suitable for you. We are with
            you in every step.
          </p>
        </div>

        <div className="flex flex-col items-center justify-center p-8 bg-[#0d1b2a]">
          <Clock className="text-blue-400 mb-2" size={28} />
          <h3 className="font-bold text-lg mb-1">Save Money</h3>
          <p className="text-sm text-gray-200 max-w-xs">
            With our quality yet affordable services, save more for your
            business.
          </p>
        </div>

        <div className="flex flex-col items-center justify-center p-8 bg-black">
          <ShieldCheck className="text-blue-400 mb-2" size={28} />
          <h3 className="font-bold text-lg mb-1">Secure Future</h3>
          <p className="text-sm text-gray-300 max-w-xs">
            Always use secure systems for better risk management and future
            safety.
          </p>
        </div>
      </div>

      {/* ===== Services Grid ===== */}
      <div className="relative z-10 py-16 px-6 md:px-20 bg-white/90">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900">
            Services
          </h2>
          <div className="mt-2 w-16 h-1 bg-[#4292CF] mx-auto"></div>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-10 w-[62%] mx-auto">
          {services.map((service, idx) => (
            <div
              key={idx}
              className="border border-[#4292CF] aspect-square w-56 sm:w-60 md:w-74 flex flex-col justify-center items-center text-center hover:shadow-xl hover:-translate-y-1 transition-all duration-300 mx-auto p-5 hover:bg-white/60"
            >
              {service.icon}
              <h3 className="font-semibold text-lg mb-2">{service.title}</h3>
              <p className="text-gray-600 text-sm leading-relaxed">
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
    </section>
  );
};
