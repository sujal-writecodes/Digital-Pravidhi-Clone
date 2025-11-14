import React, { useState, useEffect } from "react";
import { ReactTyped } from "react-typed";
import { motion } from "framer-motion";

import Hero1 from "../../assets/Images/Hero1.webp";
import Hero2 from "../../assets/Images/Hero2.jpg";
import Hero3 from "../../assets/Images/Hero3.webp";

export const HeroSection = ({
  title,
  highlightedText,
  description,
  buttonText,
  buttonIcon,
}) => {
  const images = [Hero1, Hero2, Hero3];
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentImageIndex((prevIndex) =>
        prevIndex === images.length - 1 ? 0 : prevIndex + 1
      );
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section className="relative h-screen flex items-center justify-center overflow-hidden px-6 md:px-16">
      {/* Background Image with fade transition */}
      <motion.div
        key={currentImageIndex}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, ease: "easeInOut" }}
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: `url(${images[currentImageIndex]})` }}
      ></motion.div>

      <div className="absolute inset-0 bg-linear-to-r from-gray-900/95 to-gray-900/60 z-10"></div>

      <div
        className="relative z-20 max-w-4xl text-center md:text-left
                mr-0 sm:mr-10 md:mr-20 lg:mr-40 xl:mr-60"
      >
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: "easeOut" }}
        >
          <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-extrabold mb-6 leading-tight text-white">
            {title}{" "}
            <span className="inline-block text-orange-500">
              <ReactTyped
                strings={[
                  "Professionals",
                  "Friendly Assistance",
                  "Creative Innovators",
                ]}
                typeSpeed={70}
                backSpeed={40}
                backDelay={1200}
                loop
                showCursor={true}
                cursorChar="|"
              />
            </span>
          </h1>

          <p className="text-base sm:text-lg md:text-xl mb-8 text-gray-200 max-w-3xl mx-auto md:mx-0 leading-relaxed">
            {description}
          </p>

          <motion.button
            initial={{ x: -200, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ ease: "easeInOut" }}
            whileHover={{ scale: 0.95 }}
            whileTap={{ scale: 0.9 }}
            className="bg-[#356B95] hover:bg-[#BC8321] text-white px-6 sm:px-8 py-3 sm:py-4 rounded-lg font-semibold inline-flex items-center gap-2 transition-all shadow-lg"
          >
            {buttonText}
            {buttonIcon}
          </motion.button>
        </motion.div>
      </div>
    </section>
  );
};
