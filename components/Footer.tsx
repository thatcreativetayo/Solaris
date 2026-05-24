"use client";

import { motion, useInView } from "framer-motion";
import Image from "next/image";
import { useRef } from "react";

export default function Footer() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });

  return (
    <footer ref={ref} className="px-4 sm:px-6 py-6 sm:py-8 bg-white">
      <div className="max-w-7xl mx-auto">
        {/* Hero image banner */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="relative w-full rounded-xl sm:rounded-2xl overflow-hidden mb-8 sm:mb-10"
          style={{ height: "240px", minHeight: "240px" }}
        >
          {/* Replace src with your actual illustration */}
          <img
            src="/herobg.svg"
            alt="Solar homes"
            className="w-full h-full object-cover"
            onError={(e) => {
              (e.currentTarget as HTMLImageElement).style.display = "none";
            }}
          />
          {/* Fallback gradient */}
          <div
            className="absolute inset-0 -z-10"
            style={{
              background:
                "radial-gradient(ellipse at 50% 0%, #fde8e0 0%, #fdf1ec 40%, #e8f5e9 100%)",
            }}
          />
          {/* Noise overlay — monotone #C94141 @ 14.5% opacity, 1.6px grain */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0"
            style={{
              backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='200' height='200'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.625' numOctaves='1' stitchTiles='stitch'/%3E%3CfeColorMatrix type='saturate' values='0'/%3E%3C/filter%3E%3Crect width='200' height='200' filter='url(%23n)'/%3E%3C/svg%3E")`,
              backgroundSize: "200px 200px",
              backgroundColor: "#C94141",
              mixBlendMode: "multiply",
              opacity: 0.145,
            }}
          />
        </motion.div>

        {/* Main footer row */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="flex flex-col md:flex-row md:items-start md:justify-between gap-8 sm:gap-10 mb-8 sm:mb-10"
        >
          {/* Brand */}
          <div className="flex flex-col gap-2 sm:gap-3 max-w-xs">
            <Image
              src="/logo.svg"
              alt="Logo"
              width={1000}
              height={1000}
              className="w-20 sm:w-25 h-auto"
            />
            <p className="text-black/80 font-medium text-xs sm:text-sm leading-relaxed">
              Clean Energy, Zero Hassle. Powering Homes And Businesses With
              Smarter Solar.
            </p>
          </div>

          {/* Nav links */}
          <div className="flex gap-12 sm:gap-16 text-xs sm:text-sm">
            <ul className="flex flex-col gap-2 sm:gap-3 font-medium text-black">
              <li>
                <a href="#" className="hover:text-green-600 transition-colors">
                  Services
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-green-600 transition-colors">
                  About Us
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-green-600 transition-colors">
                  Our Projects
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-green-600 transition-colors">
                  Contact Us
                </a>
              </li>
            </ul>

            <ul className="flex flex-col gap-2 sm:gap-3 text-black/50 font-medium">
              <li>
                <a href="#" className="hover:text-green-600 transition-colors">
                  Terms of Service
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-green-600 transition-colors">
                  Privacy Policy
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-green-600 transition-colors">
                  Cookies
                </a>
              </li>
            </ul>
          </div>
        </motion.div>

        {/* Bottom bar */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="border-t border-black/20 pt-4 sm:pt-6 text-xs sm:text-sm text-black/50"
        >
          2026 Solaris. All rights reserved.
        </motion.div>
      </div>
    </footer>
  );
}

function SolarIcon({ className }: { className: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
    >
      <circle cx="12" cy="12" r="3" strokeWidth="2" />
      <path
        d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41"
        strokeWidth="2"
        strokeLinecap="round"
      />
    </svg>
  );
}
