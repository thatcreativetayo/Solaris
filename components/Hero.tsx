'use client';

import { motion } from "framer-motion";
import Image from "next/image";

export default function Hero() {
  return (
    <section className="relative w-full overflow-hidden h-screen sm:min-h-[560px] md:min-h-[680px]">
      {/* Background SVG — fills section, cropped on mobile */}
      <Image
        src="/herobg.svg"
        alt="Hero background"
        fill
        className="object-cover object-center"
        priority
      />

      {/* Overlay content — truly centered at all sizes */}
      <div className="relative z-10 flex items-center justify-center min-h-[480px] sm:min-h-[560px] md:min-h-[680px] px-4 sm:px-6">
        <div className="max-w-3xl w-full mx-auto text-center py-16 sm:py-20 md:py-28">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="flex flex-col items-center gap-5 sm:gap-6"
          >
            <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-[60px] text-accent font-semibold leading-tight">
              Cut Your Energy Bill<br />
              by Up to 80%
            </h1>

            <p className="text-sm sm:text-base md:text-lg text-accent font-medium max-w-md sm:max-w-lg">
              Solar energy isn't just green — it's smart. Generate your own power, reduce your costs, and build a sustainable home.
            </p>

            <div className="flex flex-row gap-3 w-full sm:w-auto justify-center">
              <button className="w-full mx-auto sm:w-auto bg-accent border-[1.5px] border-accent text-white px-7 py-2.5 rounded-full font-medium hover:opacity-90 transition-all hover:scale-105 text-sm sm:text-base">
                Get Free Quote
              </button>
              <button className="w-full mx-auto sm:w-auto border-[1.5px] border-accent px-7 py-2.5 text-accent rounded-full font-medium transition-all hover:scale-105 text-sm sm:text-base">
                How it Works
              </button>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}