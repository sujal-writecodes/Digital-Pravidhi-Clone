import React from "react";
import { motion } from "framer-motion";

import client1 from "../../src/assets/Images/c-1.webp";
import client2 from "../../src/assets/Images/c-2.webp";
import client3 from "../../src/assets/Images/c-3.webp";
import client4 from "../../src/assets/Images/c-4.webp";
import client5 from "../../src/assets/Images/c-5.webp";
import client6 from "../../src/assets/Images/c-6.webp";
import client7 from "../../src/assets/Images/c-7.webp";
import client8 from "../../src/assets/Images/c-8.webp";
import client9 from "../../src/assets/Images/c-9.webp";
import client10 from "../../src/assets/Images/c-10.webp";
import client11 from "../../src/assets/Images/c-11.webp";
import client12 from "../../src/assets/Images/c-12.webp";

export const ClientsSection = () => {
  const clients = [
    { name: "Volkswagen", logo: client1 },
    { name: "NTV", logo: client2 },
    { name: "Digi UK", logo: client3 },
    { name: "Shop on Hand", logo: client4 },
    { name: "KU", logo: client5 },
    { name: "Kamana", logo: client6 },
    { name: "BB", logo: client7 },
    { name: "Real State of Nepal", logo: client8 },
    { name: "Bimal TV", logo: client9 },
    { name: "Sajilo Chha", logo: client10 },
    { name: "BYD", logo: client11 },
    { name: "MG", logo: client12 },
  ];

  const allClients = [...clients, ...clients];

  const itemVariants = {
    animate: {
      x: ["0%", "-100%"],
      transition: {
        x: {
          repeat: Infinity,
          repeatType: "loop",
          duration: clients.length * 2,
          ease: "linear",
        },
      },
    },
  };

  return (
    <section className="py-16 bg-gray-100 overflow-hidden relative">
      <div className="max-w-7xl mx-auto px-4 text-center">
        <h2 className="text-3xl font-bold mb-10">
          Our Clients
          <span className="block w-20 h-1 bg-[#4292CF] mx-auto mt-1 "></span>
        </h2>

        <div className="relative w-full overflow-hidden ">
          <motion.div
            className="flex gap-20"
            variants={itemVariants}
            animate="animate"
          >
            {allClients.map((client, idx) => (
              <div
                key={idx}
                className="bg-white rounded-xl shadow-md flex items-center justify-center min-w-[200px] h-24 p-4 hover:shadow-xl transition-transform duration-300 hover:scale-105"
              >
                <img
                  src={client.logo}
                  alt={client.name}
                  className="max-h-16 w-auto object-contain"
                />
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
};
