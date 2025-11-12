import React from "react";
import { Facebook, Linkedin, Github, Megaphone } from "lucide-react";

export const topBarData = {
  email: "info@digitalpravidhi.com",
  phone: "+977-9746464149",
  socialLinks: [
    {
      name: "Facebook",
      url: "https://facebook.com",
      icon: <Facebook size={16} />,
    },
    {
      name: "LinkedIn",
      url: "https://linkedin.com",
      icon: <Linkedin size={16} />,
    },
    {
      name: "Github",
      url: "https://github.com",
      icon: <Github size={16} />,
    },
  ],
};

export const heroData = {
  title: "We are",
  highlightedText: "Professionals",
  description:
    "Are you ready to take your business to the next level? At Digital Pravidhi, we provide tailored services designed to empower your business and ensure a secure, resilient future. Explore our website to discover how we can help you grow, save money, and manage risks effectively.",
  buttonText: "Book A Consultant",
  buttonIcon: <Megaphone size={18} />,
};
