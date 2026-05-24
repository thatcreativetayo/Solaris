'use client';

import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { SolarEnergyIcon, EcoEnergyIcon, Home01Icon, Calendar03Icon, Cash01Icon, EnergyIcon } from "hugeicons-react";
import Image from "next/image";

export default function PowerSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section ref={ref} className="py-10 pt-16 sm:pt-24 px-4 sm:px-6 bg-white">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-12 sm:mb-16"
        >
          <h2 className="text-2xl sm:text-3xl leading-tight sm:leading-15 text-[#3D3D3F] md:text-4xl lg:text-5xl font-medium gap-3 mb-3 sm:mb-4 px-2">
            <Image src="/path3.svg" alt="Icon" width={1000} height={1000} className="size-7 sm:size-10 inline mb-1 sm:mb-2" /><span className="text-[#A0A0A0]"> We're here</span> to power <Image src="/path2.svg" alt="Icon" width={1000} height={1000} className="size-7 sm:size-10 inline mb-1 sm:mb-2" />  <br />your world. <Image src="/path.svg" alt="Icon" width={1000} height={1000} className="size-7 sm:size-10 inline mb-1 sm:mb-2" />
          </h2>
          <p className="text-[#3D3D3F] max-w-2xl mx-auto text-base sm:text-lg font-medium px-4">
           From your first consultation to the day your panels go live and every sunny day after Solaris has you covered. Clean energy, zero hassle.
          </p>
        </motion.div>

        {/* PLACEHOLDER: Add house with solar panels image */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={isInView ? { opacity: 1, scale: 1 } : {}}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="relative mb-12 sm:mb-16 rounded-2xl sm:rounded-3xl overflow-hidden"
        >
          <div className="w-full min-h-[500px] sm:h-120 bg-gradient-to-br from-gray-200 to-gray-300 flex items-end p-4 sm:p-6 justify-center">
             <Image src="/powerbg.png" alt="Icon" width={1000} height={1000} className="size-10 h-full absolute inset-0 z-0 w-full object-cover inline" />
        <div className="grid z-10 grid-cols-1 md:grid-cols-3 gap-4 sm:gap-6 w-full">
          {[
            {
              icon: <EnergyIcon className="size-5 sm:size-6.5" />,
              title: "Go Green Energy",
              description: "Every kilowatt from Solaris means less carbon in the air. Power your life and protect the planet  at the same time."
            },
            {
              icon: <EcoEnergyIcon className="size-5 sm:size-6.5" />,
              title: "No Generator Noise",
              description: "Solar is completely silent. No fuel. No fumes. No 2 AM generator roar  just clean, quiet power running your home."
            },
            {
              icon: <Cash01Icon className="size-5 sm:size-6.5" />,
              title: "Save on Bills",
              description: "Cut your electricity bill by up to 80%. Your solar system pays for itself then keeps paying you back for decades."
            }
          ].map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.4 + index * 0.1 }}
              className="bg-white border hover:scale-102 transition-all duration-200 border-gray-200 rounded-2xl sm:rounded-3xl p-4 sm:p-6 hover:shadow-lg"
            >
              <div className="text-accent w-fit rounded-lg mb-2 sm:mb-3 p-1.5 sm:p-2 bg-[#EAF3DE]">{feature.icon}</div>
              <h1 className="font-semibold text-lg sm:text-xl text-accent mb-2 sm:mb-3 tracking-wide">{feature.title}</h1>
              <p className="text-accent font-medium text-sm sm:text-md leading-relaxed sm:leading-4.75">{feature.description}</p>
            </motion.div>
          ))}
        </div>
          </div>
        </motion.div>

        {/* Feature Cards */}
      </div>
    </section>
  );
}
