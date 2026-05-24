'use client';

import { motion, useInView } from "framer-motion";
import { useRef, useState } from "react";
import { ArrowLeft01Icon, ArrowRight01Icon } from "hugeicons-react";
import Image from "next/image";

const testimonials = [
  {
    name: "Alex Carter",
    role: "Homeowner",
    text: "Our bill dropped from $240 to $32 a month. The Solaris team made the entire process feel effortless.",
    image: "/test1.png",
  },
  {
    name: "Jon Doe",
    role: "Homeowner",
    text: "Professional, transparent, and fast. Panels were live in three weeks and we're saving more than they projected.",
    image: "/test2.png",
  },
  {
    name: "Maria Nguyen",
    role: "Small Business Owner",
    text: "I was skeptical at first, but the ROI has been incredible. Our warehouse energy costs are down by 60% in under a year.",
    image: "/test1.png",
  },
  {
    name: "James Okafor",
    role: "Homeowner",
    text: "The installation crew was in and out in a day. No mess, no hassle — and my neighbors keep asking who did it.",
    image: "/test2.png",
  },
  {
    name: "Sandra Mehl",
    role: "Property Manager",
    text: "We've rolled Solaris out across four rental units now. Tenants love the savings and it's become a real selling point.",
    image: "/test1.png",
  },
  {
    name: "David Osei",
    role: "Homeowner",
    text: "What impressed me most was the transparency — every cost, every saving, laid out clearly before I signed anything.",
    image: "/test2.png",
  },
  {
    name: "Priya Sharma",
    role: "Architect",
    text: "As someone who thinks about buildings for a living, I was impressed by how cleanly the panels integrated with the roofline. Form and function.",
    image: "/test1.png",
  },
];

const CARDS_PER_PAGE = 2;

export default function TestimonialsSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const [page, setPage] = useState(0);

  const totalPages = Math.ceil(testimonials.length / CARDS_PER_PAGE);
  const visible = testimonials.slice(page * CARDS_PER_PAGE, page * CARDS_PER_PAGE + CARDS_PER_PAGE);

  const prev = () => setPage((p) => Math.max(0, p - 1));
  const next = () => setPage((p) => Math.min(totalPages - 1, p + 1));

  return (
    <section ref={ref} className="py-12 sm:py-20 px-4 sm:px-6 bg-white">
      <div className="max-w-7xl mx-auto">

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="flex flex-col md:flex-row md:items-start md:justify-between gap-4 mb-8 sm:mb-12"
        >
          <div className="flex flex-col gap-2 sm:gap-3">
            <div className="border-[1.5px] border-gray-300 rounded-full py-1 px-3 text-black w-fit text-xs sm:text-sm">
              Testimonial
            </div>
            <h2 className="text-2xl sm:text-3xl md:text-5xl font-medium tracking-tight">
              What our customers say
            </h2>
            <p className="text-black/50 text-xs sm:text-sm">Hear from our valued Customers</p>
          </div>

          {/* Nav arrows */}
          <div className="flex gap-2 mt-2 md:mt-2">
            <button
              onClick={prev}
              disabled={page === 0}
              className="w-8 h-8 sm:w-9 sm:h-9 rounded-full border border-gray-300 flex items-center justify-center hover:bg-gray-50 transition-colors disabled:opacity-30 disabled:cursor-not-allowed"
              aria-label="Previous"
            >
              <ArrowLeft01Icon className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-gray-600" />
            </button>
            <button
              onClick={next}
              disabled={page === totalPages - 1}
              className="w-8 h-8 sm:w-9 sm:h-9 rounded-full border border-gray-300 flex items-center justify-center hover:bg-gray-50 transition-colors disabled:opacity-30 disabled:cursor-not-allowed"
              aria-label="Next"
            >
              <ArrowRight01Icon className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-gray-600" />
            </button>
          </div>
        </motion.div>

        {/* Cards grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-5">
          {visible.map((t, i) => (
            <motion.div
              key={`${page}-${i}`}
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="bg-gray-50 rounded-xl sm:rounded-2xl overflow-hidden flex flex-col sm:flex-row"
            >
              {/* Image */}
              <div className="w-full sm:w-2/5 h-48 sm:h-auto flex-shrink-0 relative">
                <img
                  src={t.image}
                  alt={t.name}
                  className="w-full h-full object-cover"
                  onError={(e) => {
                    // Fallback gradient if image missing
                    (e.currentTarget as HTMLImageElement).style.display = "none";
                  }}
                />
                <div className="absolute inset-0 bg-gradient-to-br from-gray-200 to-gray-300 -z-10" />
              </div>

              {/* Content */}
              <div className="flex flex-col justify-between p-4 sm:p-6 flex-1">
                <p className="text-black font-medium text-sm sm:text-base leading-relaxed">
                  &ldquo;{t.text}&rdquo;
                </p>

                <div className="flex items-center gap-2 sm:gap-3 mt-4 sm:mt-6">
                  <Image src="/path3.svg" alt="Logo" width={1000} height={1000} className="size-6 sm:size-7.5" />
                  <div>
                    <div className="font-semibold text-black/90 text-xs sm:text-sm">{t.name}</div>
                    <div className="text-xs text-black/50">{t.role}</div>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function SolarIcon({ className }: { className: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor">
      <circle cx="12" cy="12" r="3" strokeWidth="2" />
      <path
        d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41"
        strokeWidth="2"
        strokeLinecap="round"
      />
    </svg>
  );
}