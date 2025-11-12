import React, { useState, useEffect, useRef } from "react";
import { Quote } from "lucide-react";
import buildings from "../assets/Images/facts-bg.webp";

export const StatsSection = () => {
  const [counters, setCounters] = useState([
    { value: 0, target: 159, label: "Clients" },
    { value: 0, target: 219, label: "Projects" },
    { value: 0, target: 1429, label: "Cup Of Coffee" },
    { value: 0, target: 14, label: "Hard Workers" },
  ]);
  const [isVisible, setIsVisible] = useState(false);
  const statsRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.1 }
    );

    if (statsRef.current) observer.observe(statsRef.current);

    return () => {
      if (statsRef.current) observer.unobserve(statsRef.current);
    };
  }, []);

  useEffect(() => {
    if (!isVisible) return;

    const duration = 2000;
    let startTime;
    let animationFrame;

    const animate = (currentTime) => {
      if (!startTime) startTime = currentTime;
      const progress = Math.min((currentTime - startTime) / duration, 1);

      const easeOutQuart = 1 - Math.pow(1 - progress, 4);

      setCounters((prevCounters) =>
        prevCounters.map((counter) => ({
          ...counter,
          value: Math.floor(easeOutQuart * counter.target),
        }))
      );

      if (progress < 1) {
        animationFrame = requestAnimationFrame(animate);
      }
    };

    animationFrame = requestAnimationFrame(animate);

    return () => cancelAnimationFrame(animationFrame);
  }, [isVisible]);

  return (
    <section
      className="relative bg-cover bg-center bg-fixed py-20"
      style={{ backgroundImage: `url(${buildings})` }}
    >
      {/* Overlay */}
      <div className="absolute inset-0 bg-white/90"></div>

      <div className="max-w-7xl mx-auto relative px-4 mt-15">
        {/* Quote Card */}
        <div className="absolute -top-42 left-1/5 transform -translate-x-1/2 z-20">
          <div
            className="bg-white/90 rounded-2xl p-8 w-96 relative"
            style={{
              boxShadow: "inset 0 4px 15px rgba(0,0,0,0.3)",
            }}
          >
            <div className="text-[#4292CF] text-5xl mb-4 text-center">
              <Quote />
            </div>
            <p className="text-gray-700 text-center italic mb-2">
              Sometimes life is going to hit you in the head with a brick. Don't
              lose faith. This is the heading
            </p>
            <p className="text-[#F9A618] text-center font-semibold">
              Steve Jobs
            </p>
          </div>
        </div>

        {/* Main Stats Box */}
        <div className="relative z-10">
          {/* Facts Heading */}
          <div className="text-center mb-12">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-800 relative inline-block">
              Facts
              <div className="absolute left-1/2 transform -translate-x-1/2 w-16 h-1 bg-[#F9A618] mt-1"></div>
            </h2>
          </div>

          {/* Stats Grid */}
          <div
            ref={statsRef}
            className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8"
          >
            {counters.map((counter, index) => (
              <div key={index} className="flex flex-col items-center">
                <div className="text-6xl md:text-7xl font-bold text-[#F9A618] mb-2">
                  {counter.value.toLocaleString()}
                </div>
                <div className="text-lg md:text-xl text-blue-500 font-medium">
                  {counter.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
