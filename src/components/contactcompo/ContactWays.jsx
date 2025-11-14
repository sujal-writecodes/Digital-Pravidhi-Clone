import React, { useState } from "react";
import { Phone, Users, MessageCircle, Headphones } from "lucide-react";
import gg from "../../assets/Images/undraw_personal-information_h7kf.svg";

export const ContactWays = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Form submitted:", formData);
    alert("Thank you for your message! We will get back to you soon.");
    setFormData({ name: "", email: "", subject: "", message: "" });
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const cards = [
    {
      icon: <Phone className="w-10 h-10 text-yellow-500" />,
      title: "Let's Talk",
      description:
        "Answer the phone to have a conversation with one of our team members.",
      action: "Call Now",
      actionColor: "text-yellow-500",
    },
    {
      icon: <Users className="w-10 h-10 text-yellow-500" />,
      title: "We are Social",
      description:
        "Participate actively in the process of turning the dream into a tangible reality starting today.",
      action: "Join Now",
      actionColor: "text-yellow-500",
    },
    {
      icon: <MessageCircle className="w-10 h-10 text-yellow-500" />,
      title: "FAQ",
      description:
        "Delve into comprehensive responses to your succinct inquiries conveniently found here.",
      action: "Read Now",
      actionColor: "text-yellow-500",
    },
    {
      icon: <Headphones className="w-10 h-10 text-yellow-500" />,
      title: "Support",
      description:
        "We're available to assist with any questions or inquiries you may have, no matter how big or small.",
      action: "Help & Support",
      actionColor: "text-yellow-500",
    },
  ];

  return (
    <div className="min-h-screen bg-gray-50 py-16 px-6">
      <div className="max-w-7xl mx-auto">
        {/* Service Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-20">
          {cards.map((card, index) => (
            <div
              key={index}
              className="bg-white rounded-lg shadow-md p-8 hover:shadow-lg transition-shadow border border-blue-500"
            >
              <div className="flex justify-center mb-4">
                <div className="p-3 bg-yellow-50 rounded-full">{card.icon}</div>
              </div>
              <h3 className="text-xl font-semibold text-gray-800 text-center mb-3">
                {card.title}
              </h3>
              <p className="text-gray-600 text-center text-sm mb-4 leading-relaxed">
                {card.description}
              </p>
              <div className="text-center">
                <button
                  className={`${card.actionColor} font-semibold hover:underline hover:cursor-pointer`}
                >
                  {card.action}
                </button>
              </div>
            </div>
          ))}
        </div>

        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Illustration */}
          <div className="flex justify-center">
            <img
              src={gg}
              alt="Contact illustration"
              className="max-w-full h-auto"
            />
          </div>

          <div className="bg-white rounded-lg shadow-md p-5">
            <form onSubmit={handleSubmit}>
              <div className="mb-6">
                <label className="block text-gray-700 font-medium mb-2">
                  Your name
                </label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  required
                />
              </div>

              <div className="mb-6">
                <label className="block text-gray-700 font-medium mb-2">
                  Your email
                </label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  required
                />
              </div>

              <div className="mb-6">
                <label className="block text-gray-700 font-medium mb-2">
                  Subject
                </label>
                <input
                  type="text"
                  name="subject"
                  value={formData.subject}
                  onChange={handleChange}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  required
                />
              </div>

              <div className="mb-6">
                <label className="block text-gray-700 font-medium mb-2">
                  Your message (optional)
                </label>
                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  rows="5"
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none"
                ></textarea>
              </div>

              <button
                type="submit"
                className="bg-[#356B95] text-white font-semibold px-8 py-3 rounded-lg hover:bg-[#1869a6] transition-colors block mx-auto"
              >
                SUBMIT
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};
