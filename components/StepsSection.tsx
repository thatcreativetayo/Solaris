"use client";

import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import {
  FileSearchIcon,
  Calculator01Icon,
  SolarPanel05Icon,
} from "hugeicons-react";
import Image from "next/image";

export default function StepsSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const steps = [
    {
      number: "1",
      icon: <FileSearchIcon className="size-7" />,
      title: "Check your eligibility",
      description:
        "Answer a few questions about your home and energy usage to see if you qualify.",
    },
    {
      number: "2",
      icon: <Calculator01Icon className="size-7" />,
      title: "Get a free quote",
      description:
        "Get a detailed quote with no hidden fees. See exactly how much you'll save.",
    },
    {
      number: "3",
      icon: <SolarPanel05Icon className="size-7" />,
      title: "Installation",
      description:
        "Professional installation in as little as one day. Start saving immediately.",
    },
  ];

  return (
    <section ref={ref} className="relative min-h-[600px] sm:min-h-[700px] md:h-140 w-full flex justify-center items-center overflow-hidden py-12 sm:py-0">
      <Image
        src="/steps.png"
        alt="Solar"
        width={1000}
        height={100}
        className="h-full absolute z-0 inset-0 object-cover w-full"
      />

      <div className="max-w-7xl md:max-w-332 px-4 sm:px-6 md:p-10 z-30 relative md:absolute mx-auto w-full">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-10 sm:mb-16"
        >
          <div className="bg-white w-fit mx-auto text-black text-sm sm:text-base border-2 border-accent rounded-full py-1 sm:py-1.25 px-3 sm:px-3.5 mb-4 sm:mb-5">How it works</div>
          <h2 className="text-3xl sm:text-5xl text-white md:text-6xl lg:text-7xl font-medium mb-4">
            Three steps to solaris
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 sm:gap-8">
          {steps.map((step, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.2 + index * 0.1 }}
              className="bg-white backdrop-blur-sm rounded-xl sm:rounded-2xl p-5 sm:p-6 hover:shadow-xl transition-shadow"
            >
              <div className="flex items-center gap-4 mb-2">
                <div className="text-accent p-1.5 bg-[#EAF3DE] rounded-xl">{step.icon}</div>
              </div>
              <h3 className="text-lg sm:text-xl font-semibold text-black/75 mb-3 sm:mb-4">{step.title}</h3>
              <p className="text-black/40 text-base sm:text-lg leading-relaxed">
                {step.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
