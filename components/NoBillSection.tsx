'use client';

import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { Sun02Icon, SolarPanel05Icon } from "hugeicons-react";
import Image from "next/image";

export default function NoBillSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section ref={ref} className="py-12 sm:py-20 px-4 sm:px-6 bg-gray-50">
      <div className="max-w-7xl mx-auto">
        <div className="grid md:grid-cols-2 gap-8 sm:gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8 }}
          >
            <div className="flex items-center gap-2 mb-3 sm:mb-4 border-[1.5px] border-accent rounded-full py-1 w-fit px-3 sm:px-4.5">
            <Image src="/path3.svg" alt="LogoIcon" width={1000} height={1000} className="size-4 sm:size-5.5" />
              <span className="text-black text-sm sm:text-base">Why Solaris</span>
            </div>
            
            <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-[58px] leading-tight sm:leading-18 font-medium mb-4 sm:mb-6">
              The sun never sends<br />a bill.
            </h2>
            
            <p className="text-[#3D3D3F] mb-5 sm:mb-6 text-base sm:text-[19px] leading-relaxed">
              Most homes are paying for energy they could be generating. Solaris changes that. We design, install, and maintain solar systems built to perform  giving you real energy independence from day one.
No complexity. No hidden costs. Just sunlight turned into savings, every single day.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-3 sm:gap-4">
              <button className="bg-accent border-[1.5px] border-accent text-white px-6 sm:px-8 py-2.5 rounded-full font-medium transition-all hover:scale-105">
                Get Free Quote
              </button>
              <button className="border-[1.5px] text-accent border-accent px-6 sm:px-8 py-2.5 rounded-full font-medium transition-all hover:scale-105">
                How it Works
              </button>
            </div>
          </motion.div>

          {/* PLACEHOLDER: Add solar panel/sky image */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative w-full md:w-4/5 md:ml-auto flex justify-center items-center noise-bg h-64 sm:h-96 md:h-full rounded-2xl sm:rounded-3xl overflow-hidden"
          >
            <Image src="/solarbg.png" alt="Solar" width={1000} height={100} className="h-full w-full"/>
            <div className="absolute h-full w-full inset-0 z-0 backdrop-blur-sm"></div>
            <Image src="/solar.png" alt="Solar" width={1000} height={100} className="h-48 sm:h-64 md:h-80 absolute bottom-0 z-10 w-auto"/>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
