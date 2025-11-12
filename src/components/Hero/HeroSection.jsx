import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { ReactTyped } from "react-typed";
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

  // Changes background every 3 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentImageIndex((prevIndex) =>
        prevIndex === images.length - 1 ? 0 : prevIndex + 1
      );
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  return (
    <section className="relative h-screen flex items-center justify-start overflow-hidden px-6 md:px-16">
      {/* Background Image with fade transition */}
      <motion.div
        key={currentImageIndex} // triggers animation on change
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, ease: "easeInOut" }}
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage: `url(${images[currentImageIndex]})`,
        }}
      ></motion.div>

      {/* Dark Overlay */}
      <div className="absolute inset-0 bg-linear-to-r from-gray-900/95 to-gray-900/60 z-10"></div>

      {/* Content */}
      <div
        className="relative z-20 text-left text-white"
        style={{ marginLeft: "200px" }}
      >
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: "easeOut" }}
        >
          {/* Title with typing effect */}
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold mb-6 leading-tight">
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

          {/* Description */}
          <p className="text-base sm:text-lg md:text-xl mb-8 text-gray-200 max-w-2xl leading-relaxed">
            {description}
          </p>

          {/* Button Slide-in */}
          <motion.button
            initial={{ x: -200, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ ease: "easeInOut" }}
            whileHover={{ scale: 0.9 }}
            whileTap={{ scale: 0.95 }}
            className="bg-[#356B95] hover:bg-[#BC8321] text-white px-8 py-4 rounded-lg font-semibold inline-flex items-center gap-2 transition-all shadow-lg"
          >
            {buttonText}
            {buttonIcon}
          </motion.button>
        </motion.div>
      </div>
    </section>
  );
};
