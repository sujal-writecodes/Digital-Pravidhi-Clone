import React from "react";
import aboutbg from "../../assets/Images/aboutbg.webp";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";

export const HeroHeader = () => {
  const stats = [
    { title: "Customer Support", percent: 89, label: "24/7 Support" },
    { title: "Business Consultation", percent: 91, label: "Counseling" },
    { title: "Quality Work", percent: 85, label: "Best Service" },
  ];

  return (
    <>
      <div className="relative py-24 px-4 overflow-hidden">
        <div className="absolute inset-0">
          <div
            className="absolute inset-0 bg-cover bg-center blur-sm brightness-50"
            style={{ backgroundImage: `url(${aboutbg})` }}
          ></div>

          <div className="absolute inset-0 bg-black/60"></div>
        </div>

        <div className="relative max-w-6xl mx-auto text-center">
          <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-4 drop-shadow-lg">
            Let's <span className="text-[#F9A618]">Digitize</span> Your Business
            Together
          </h1>

          <p className="text-blue-300 text-lg font-medium">
            <Link
              to="/about"
              className="hover:text-[#F9A618] transition-colors duration-300"
            >
              / About Us
            </Link>
          </p>
        </div>
      </div>

      <div className="py-16 px-4 ">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl font-bold text-center mb-12">
            About Us
            <div className="w-20 h-1 bg-blue-500 mx-auto mt-3"></div>
          </h2>

          <div className="grid md:grid-cols-2 gap-12 items-start">
            <div className="space-y-10">
              {stats.map((item, index) => (
                <div key={index}>
                  <h3 className="text-xl font-semibold text-blue-500 mb-3">
                    {item.title}
                  </h3>
                  <div className="flex items-center gap-3">
                    <div className="flex-1 bg-gray-200 h-6 overflow-hidden relative">
                      <motion.div
                        className="bg-linear-to-r from-[#F9A618] to-[#F9A618] h-full flex items-center justify-between px-4 text-white text-sm font-semibold"
                        initial={{ width: 0 }}
                        whileInView={{ width: `${item.percent}%` }}
                        viewport={{ once: true }}
                        transition={{
                          duration: 1.5,
                          ease: "easeOut",
                          delay: index * 0.2,
                        }}
                      >
                        <span>{item.label}</span>
                        <span>{item.percent}%</span>
                      </motion.div>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className="text-gray-700 leading-relaxed space-y-4">
              <p className="text-justify">
                Digital Pravidhi is a leading IT company in Nepal. Located at
                Anamnagar Kathmandu, the heart of Nepal, we offers you probably
                the best and complete Deal. We have a talented team of
                professionals for all your technical needs with over 5 years of
                professional experience in their related field who are highly
                committed to help you become more agile, competitive and
                profitable through listening, guiding and executing your goal.
                With a professional package of generously customized services
                this company in Nepal has been serving clients worldwide at the
                most affordable rates. Our top priority services are Web
                development, Psd To Html, CMS, Native Apps Development, Hybrid
                Apps Developments, Software Development, Digital Marketing,
                Graphics Designing, SEO, Video Creations and On demand IT
                services to our personal and corporate clients worldwide at most
                reasonable rates. In other words, we can provide everything you
                need to Grow Your Business Digitally.
              </p>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};
