import React, { useState, useEffect } from "react";
import { ChevronLeft, ChevronRight, Star, Quote } from "lucide-react";
import aboutbg from "../assets/Images/Hero1.webp";

export const TestimonialSlider = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  const testimonials = [
    {
      id: 1,
      name: "Sanjok",
      title: "CEO, Sajilocha, Kathmandu",
      image:
        "https://api.dicebear.com/7.x/avataaars/svg?seed=Sanjok&backgroundColor=ffd700",
      text: "Digital Pravdhi's design service is exceptional. They turned my vision into a stunning, user-friendly website. Their professionalism and responsiveness made the process a breeze. Highly recommend!",
      rating: 5,
    },
    {
      id: 2,
      name: "Priya Sharma",
      title: "Founder, TechStartup Nepal",
      image:
        "https://api.dicebear.com/7.x/avataaars/svg?seed=Priya&backgroundColor=87ceeb",
      text: "Working with Digital Pravdhi was a game-changer for our business. Their attention to detail and creative solutions exceeded our expectations. The team is incredibly talented and easy to work with!",
      rating: 5,
    },
    {
      id: 3,
      name: "Rajesh Kumar",
      title: "Marketing Director, Nepal Ventures",
      image:
        "https://api.dicebear.com/7.x/avataaars/svg?seed=Rajesh&backgroundColor=98fb98",
      text: "Absolutely impressed with the quality of work! Digital Pravdhi delivered beyond what we imagined. Their innovative approach and timely delivery made our project a huge success. Couldn't ask for better partners!",
      rating: 5,
    },
    {
      id: 4,
      name: "Anita Thapa",
      title: "Owner, Himalayan Crafts",
      image:
        "https://api.dicebear.com/7.x/avataaars/svg?seed=Anita&backgroundColor=ffb6c1",
      text: "The team at Digital Pravdhi transformed our online presence completely. Their expertise in design and development is outstanding. Every interaction was smooth and professional. Highly satisfied with the results!",
      rating: 5,
    },
  ];

  const nextSlide = () => {
    setCurrentIndex((prev) => (prev + 1) % testimonials.length);
  };

  const prevSlide = () => {
    setCurrentIndex(
      (prev) => (prev - 1 + testimonials.length) % testimonials.length
    );
  };

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % testimonials.length);
    }, 6000);
    return () => clearInterval(interval);
  }, [testimonials.length]);

  const currentTestimonial = testimonials[currentIndex];

  return (
    <section
      className="relative bg-cover bg-center bg-fixed py-12 md:py-16 -mt-40"
      style={{ backgroundImage: `url(${aboutbg})` }}
    >
      {/* Overlay */}
      <div className="absolute inset-0 bg-white/93"></div>

      <div className="max-w-6xl mx-auto relative px-4">
        {/* Heading */}
        <div className="text-center mb-10 relative z-10">
          <h2 className="text-3xl md:text-3xl font-bold text-gray-800 relative inline-block">
            Testimonials
            <div className="absolute left-1/2 transform -translate-x-1/2 w-16 h-1 bg-[#4292CF] mt-1"></div>
          </h2>
        </div>

        {/* Testimonial Card */}
        <div className="flex flex-col md:flex-row items-center gap-6 md:gap-10">
          {/* Left: Avatar + Info */}
          <div className="flex flex-col items-center md:w-1/3 space-y-3">
            <img
              src={currentTestimonial.image}
              alt={currentTestimonial.name}
              className="w-28 h-28 rounded-full bg-yellow-400 p-2 shadow-lg transition-transform duration-500"
            />

            <div className="text-center">
              <h3 className="text-xl font-bold text-[#4292CF] mb-1">
                {currentTestimonial.name}
              </h3>
              <p className="text-gray-600 text-sm mb-2">
                {currentTestimonial.title}
              </p>

              <div className="flex justify-center gap-1">
                {[...Array(currentTestimonial.rating)].map((_, i) => (
                  <Star
                    key={i}
                    className="w-4 h-4 fill-yellow-400 text-yellow-400"
                  />
                ))}
              </div>
            </div>
          </div>

          {/* Right: Testimonial Text */}
          <div className="md:w-2/3 relative">
            <Quote className="text-blue-200 absolute -top-4 -left-2 w-8 h-8" />
            <p className="text-gray-700 text-base leading-relaxed italic relative z-10 pl-6">
              {currentTestimonial.text}
            </p>
          </div>
        </div>

        {/* Navigation */}
        <div className="flex justify-between items-center mt-8 pt-4">
          <button
            onClick={prevSlide}
            className="bg-[#4292CF] hover:bg-[#0060aa] text-white p-2 rounded-sm shadow-lg transition-all duration-300 hover:scale-110 active:scale-95"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>

          {/* Dots */}
          <div className="flex gap-2">
            {testimonials.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentIndex(index)}
                className={`h-2.5 rounded-full transition-all duration-300 ${
                  index === currentIndex
                    ? "w-6 bg-[#F9A618]"
                    : "w-2.5 bg-gray-300 hover:bg-gray-400"
                }`}
              />
            ))}
          </div>

          <button
            onClick={nextSlide}
            className="bg-[#4292CF] hover:bg-[#0060aa] text-white p-2 rounded-sm shadow-lg transition-all duration-300 hover:scale-110 active:scale-95"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>
      </div>

      {/* Counter */}
      <div className="text-center mt-4 text-gray-600 text-sm font-medium relative z-10">
        {currentIndex + 1} / {testimonials.length}
      </div>
    </section>
  );
};
