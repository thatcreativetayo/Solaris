"use client"
import Hero from "@/components/Hero";
import Navbar from "@/components/Navbar";
import PowerSection from "@/components/PowerSection";
import NoBillSection from "@/components/NoBillSection";
import StepsSection from "@/components/StepsSection";
import TestimonialsSection from "@/components/TestimonialsSection";
import CTASection from "@/components/CTASection";
import Footer from "@/components/Footer";
import SmoothScroll from "@/components/SmoothScroll";
import { motion } from "framer-motion";

export default function Home() {
  return (
    <SmoothScroll>
      <div className="flex flex-col">
        <Navbar />
        <Hero />
        
        {/* Stats Section */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="grid grid-cols-2 bg-[#FAFEFA] md:grid-cols-4 gap-8 py-6"
        >
          <div className="text-center">
            <div className="md:text-4xl text-3xl font-semibold text-[#3D3D3F] mb-1">500+</div>
            <div className="md:text-xl text-lg text-[#3D3D3F] font-medium">Homes powered</div>
          </div>
          <div className="text-center">
            <div className="md:text-4xl text-3xl font-semibold text-[#3D3D3F] mb-1">4.9★</div>
            <div className="md:text-xl text-lg text-[#3D3D3F] font-medium">Rated</div>
          </div>
          <div className="text-center">
            <div className="md:text-4xl text-3xl font-semibold text-[#3D3D3F] mb-1">$2M+</div>
            <div className="md:text-xl text-lg text-[#3D3D3F] font-medium">Saved</div>
          </div>
          <div className="text-center">
            <div className="md:text-4xl text-3xl font-semibold text-[#3D3D3F] mb-1">10+</div>
            <div className="md:text-xl text-lg text-[#3D3D3F] font-medium">Years Experience</div>
          </div>
        </motion.div>
        <PowerSection />
        <NoBillSection />
        <StepsSection />
        <TestimonialsSection />
        <CTASection />
        <Footer />
      </div>
    </SmoothScroll>
  );
}
