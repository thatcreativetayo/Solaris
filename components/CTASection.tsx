"use client";

import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import Image from "next/image";
import { useRef } from "react";

export default function CTASection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section ref={ref} className="py-12 sm:py-16 px-4 sm:px-6 bg-accent text-white">
      <div className="max-w-4xl mx-auto text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <div className="border-[1.5px] mx-auto mb-6 sm:mb-8 flex items-center gap-2 text-white border-gray-300 rounded-full py-1.5 sm:py-1.75 px-3 text-black w-fit text-xs sm:text-sm">
            <Image
              src="/path3.svg"
              alt="Logo"
              width={1000}
              height={1000}
              className="size-3.5 sm:size-4.5"
            />
            Go Solaris Today
          </div>

          <h2 className="text-2xl sm:text-3xl md:text-[44px] font-medium mb-3 sm:mb-2 px-4">
            Ready to power your home smarter?
          </h2>
          <p className="text-white/90 max-w-lg mx-auto mb-6 sm:mb-4 text-base sm:text-lg px-4">
            Join 500+ homeowners who made the switch. Your free quote takes less
            than 2 minutes.
          </p>

          <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center items-center px-4">
            <button className="w-full sm:w-auto bg-white text-accent px-6 sm:px-8 py-2.5 rounded-full text-base sm:text-lg font-medium hover:bg-gray-100 transition-all hover:scale-105">
              Get free Quote
            </button>
            <button className="w-full sm:w-auto border-2 border-white px-6 sm:px-8 py-2.5 rounded-full text-base sm:text-lg font-medium hover:bg-white hover:text-accent transition-all">
              How it works
            </button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
