'use client';

import { motion, useScroll, useTransform } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { useState, useEffect } from "react";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <motion.nav 
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6 }}
      className={`flex fixed top-2 sm:top-5 left-2 right-2 sm:left-0 sm:right-0 z-50 max-w-7xl mx-auto p-2 sm:p-3 pl-4 sm:pl-7 justify-between items-center rounded-full transition-all duration-300 ${
        scrolled ? 'bg-white shadow-lg shadow-black/3' : 'bg-transparent'
      }`}
    >
      <Link href="/" className="flex items-center gap-2">
        <Image src="/logo.svg" alt="Logo" width={1000} height={1000} className="w-20 sm:w-25 h-auto" />
      </Link>
      
      <div className="hidden md:flex font-medium text-accent items-center gap-8">
        <a href="#residential" className="hover:opacity-90 transition-colors">How it works</a>
        <a href="#commercial" className="hover:opacity-90 transition-colors">Our Services</a>
        <a href="#about" className="hover:opacity-90 transition-colors">About us</a>
        <a href="#faq" className="hover:opacity-90 transition-colors">Reviews</a>
      </div>

      <button className="bg-accent text-white px-4 sm:px-6 py-2 sm:py-3 rounded-full text-xs sm:text-sm font-medium hover:scale-102 transition-all duration-300">
        Get Free Quote
      </button>
    </motion.nav>
  );
}
