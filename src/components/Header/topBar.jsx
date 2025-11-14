import React from "react";
import { Mail, Phone } from "lucide-react";

export const TopBar = ({ email, phone, socialLinks }) => (
  <div className="bg-[#008EDB] text-white py-2 px-4 hidden md:block">
    <div className="max-w-7xl mx-auto flex justify-between items-center text-sm">
      <div className="flex gap-6">
        <a
          href={`mailto:${email}`}
          className="flex items-center gap-2 hover:text-blue-100"
        >
          <Mail size={16} /> {email}
        </a>
        <a
          href={`tel:${phone}`}
          className="flex items-center gap-2 hover:text-blue-100"
        >
          <Phone size={16} /> {phone}
        </a>
      </div>
      <div className="flex gap-3">
        {socialLinks.map((social, idx) => (
          <a key={idx} href={social.url} className="hover:text-blue-100">
            {social.icon}
          </a>
        ))}
      </div>
    </div>
  </div>
);
