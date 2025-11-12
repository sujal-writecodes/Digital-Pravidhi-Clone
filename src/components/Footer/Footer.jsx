import React from "react";
import {
  Facebook,
  Linkedin,
  Youtube,
  MapPin,
  Phone,
  Smartphone,
  Mail,
} from "lucide-react";

export const Footer = () => {
  const services = [
    "Web Development",
    "App Development",
    "Designing",
    "Content Writing",
    "Digital Marketing",
  ];

  const quickLinks = ["Home", "About Us", "FAQ", "Blogs", "Contact Us"];

  const socialLinks = [
    { icon: Facebook, href: "#", label: "Facebook" },
    { icon: Linkedin, href: "#", label: "LinkedIn" },
    { icon: Youtube, href: "#", label: "YouTube" },
  ];

  return (
    <div className=" bg-neutral-900 flex flex-col justify-end mt-12">
      <footer className="bg-neutral-800 text-white">
        <div className="max-w-7xl mx-auto px-6 py-12">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
            {/* About Us Section */}
            <div>
              <h3 className="text-lg font-semibold mb-5 pl-3 relative before:content-[''] before:absolute before:left-0 before:top-1/2 before:-translate-y-1/2 before:w-1 before:h-5 before:bg-[#4292CF]">
                About Us
              </h3>
              <p className="text-white leading-relaxed mb-6 text-sm">
                Digital Pravdhi, your one stop to all technical needs. Contact
                us Today and Get to know our awesome team with great services
                designated to serve you and grow your business.
              </p>
              <div className="flex gap-3">
                {socialLinks.map((social, index) => {
                  const Icon = social.icon;
                  return (
                    <a
                      key={index}
                      href={social.href}
                      aria-label={social.label}
                      className="w-11 h-11 bg-neutral-700 border border-neutral-600 flex items-center justify-center rounded hover:bg-cyan-400 hover:border-cyan-400 transition-all duration-300 hover:-translate-y-1"
                    >
                      <Icon size={18} />
                    </a>
                  );
                })}
              </div>
            </div>

            {/* Services Section */}
            <div>
              <h3 className="text-lg font-semibold mb-5 pl-3 relative before:content-[''] before:absolute before:left-0 before:top-1/2 before:-translate-y-1/2 before:w-1 before:h-5 before:bg-[#4292CF] border-b border-white pb-2">
                Services
              </h3>
              <ul className="space-y-0 border-b">
                {services.map((service, index) => (
                  <li
                    key={index}
                    className="border-b border-white last:border-b-0"
                  >
                    <a
                      href="#"
                      className="block py-2 text-white text-sm hover:text-cyan-400 hover:pl-2 transition-all duration-300"
                    >
                      {service}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Quick Links Section */}
            <div>
              <h3 className="text-lg font-semibold mb-5 pl-3 relative before:content-[''] before:absolute before:left-0 before:top-1/2 before:-translate-y-1/2 before:w-1 before:h-5 before:bg-[#4292CF] border-b border-white pb-2">
                Quick Links
              </h3>
              <ul className="space-y-0 border-b">
                {quickLinks.map((link, index) => (
                  <li
                    key={index}
                    className="border-b border-white last:border-b-0"
                  >
                    <a
                      href="#"
                      className="block py-2 text-white text-sm hover:text-cyan-400 hover:pl-2 transition-all duration-300"
                    >
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Contact Info Section */}
            <div>
              <h3 className="text-lg font-semibold mb-5 pl-3 relative before:content-[''] before:absolute before:left-0 before:top-1/2 before:-translate-y-1/2 before:w-1 before:h-5 before:bg-[#4292CF]">
                Contact Info
              </h3>
              <div className="space-y-4">
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 bg-neutral-700 border border-neutral-600 flex items-center justify-center rounded shrink-0">
                    <MapPin size={18} className="text-[#4292CF]" />
                  </div>
                  <div>
                    <p className="font-semibold text-sm">Address:</p>
                    <p className="text-neutral-400 text-sm">
                      Anamnagar, Kathmandu
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 bg-neutral-700 border border-neutral-600 flex items-center justify-center rounded shrink-0">
                    <Phone size={18} className="text-[#4292CF]" />
                  </div>
                  <div>
                    <p className="font-semibold text-sm">Phone:</p>
                    <p className="text-neutral-400 text-sm">+977-9746464149</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 bg-neutral-700 border border-neutral-600 flex items-center justify-center rounded shrink-0">
                    <Smartphone size={18} className="text-[#4292CF]" />
                  </div>
                  <div>
                    <p className="font-semibold text-sm">Mobile:</p>
                    <p className="text-neutral-400 text-sm">+977-9842532180</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 bg-neutral-700 border border-neutral-600 flex items-center justify-center rounded shrink-0">
                    <Mail size={18} className="text-[#4292CF]" />
                  </div>
                  <div>
                    <p className="font-semibold text-sm">Email:</p>
                    <p className="text-neutral-400 text-sm">
                      info@digitalpravdhi.com
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Copyright Section */}
        <div className="bg-neutral-900 py-4">
          <div className="max-w-7xl mx-auto px-6 text-center">
            <p className="text-white text-sm">
              Copyright 2025 || Digital Pravdhi Pvt Ltd
            </p>
          </div>
        </div>

        {/* Scroll to Top Button */}
        <button
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          className="fixed bottom-6 right-6 w-12 h-12 bg-cyan-400 text-white rounded flex items-center justify-center hover:bg-cyan-500 transition-colors shadow-lg"
          aria-label="Scroll to top"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="h-6 w-6"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M5 10l7-7m0 0l7 7m-7-7v18"
            />
          </svg>
        </button>
      </footer>
    </div>
  );
};
