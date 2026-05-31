"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import MagneticButton from "../ui/MagneticButton";
import HologramSphere from "../ui/HologramSphere";
import { ArrowRight, Terminal, ChevronDown, Database } from "lucide-react";

const roles = [
  "Software Engineer",
  "Data Analyst",
  "Java Developer",
  "Full Stack Developer",
  "AI & ML Student"
];

export default function Hero() {
  const [roleIndex, setRoleIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setRoleIndex((prev) => (prev + 1) % roles.length);
    }, 2500);
    return () => clearInterval(timer);
  }, []);

  const handleScrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section id="hero" className="relative min-h-screen w-full flex items-center justify-center pt-24 pb-16 overflow-hidden">
      {/* Background Gradient Orbs */}
      <div className="absolute top-[10%] left-[-10%] w-[35rem] h-[35rem] rounded-full bg-cyber-purple/10 blur-[130px] pointer-events-none animate-pulse-slow z-0" />
      <div className="absolute bottom-[20%] right-[-15%] w-[40rem] h-[40rem] rounded-full bg-cyber-pink/5 blur-[150px] pointer-events-none animate-pulse-slow delay-700 z-0" />
      
      <div className="max-w-7xl mx-auto px-6 sm:px-12 w-full grid grid-cols-1 lg:grid-cols-12 gap-12 items-center relative z-10">
        
        {/* Left Column: Bold Headline & Actions */}
        <div className="lg:col-span-7 flex flex-col items-start text-left order-2 lg:order-1">
          {/* Welcome Tag */}
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="flex items-center gap-2 px-3 py-1.5 rounded-full border border-cyber-purple/35 bg-cyber-purple/10 backdrop-blur-md mb-6"
          >
            <Terminal className="w-3.5 h-3.5 text-cyber-purple shadow-[0_0_5px_#8b5cf6]" />
            <span className="font-mono text-xs tracking-widest text-slate-300 font-medium uppercase">
              HELLO WORLD // ASHOK GANGWAR
            </span>
          </motion.div>

          {/* Main Typography Headline */}
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="text-4xl sm:text-5xl md:text-6xl font-display font-black tracking-tight leading-[1.05] text-white"
          >
            Building{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyber-purple to-cyber-pink">
              Intelligent Systems
            </span>
            ,<br />
            Scalable Applications,<br />
            and{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-neon-blue to-cyber-purple">
              Data-Driven
            </span>{" "}
            Solutions.
          </motion.h1>

          {/* Role Rotator */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="mt-6 text-lg sm:text-xl md:text-2xl font-display font-medium text-slate-400 min-h-[40px] flex items-center gap-2.5"
          >
            <span className="text-slate-300">Specializing as a</span>
            <div className="relative inline-block overflow-hidden h-[36px]">
              <AnimatePresence mode="wait">
                <motion.span
                  key={roleIndex}
                  initial={{ y: 25, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  exit={{ y: -25, opacity: 0 }}
                  transition={{ duration: 0.35, ease: "easeOut" }}
                  className="absolute left-0 inline-block font-mono font-bold text-transparent bg-clip-text bg-gradient-to-r from-cyber-purple via-cyber-pink to-cyber-purple whitespace-nowrap drop-shadow-[0_0_12px_rgba(139,92,246,0.3)]"
                >
                  {roles[roleIndex]}
                </motion.span>
              </AnimatePresence>
            </div>
          </motion.div>

          {/* Description */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="mt-6 text-base sm:text-lg text-slate-400 max-w-xl font-normal leading-relaxed"
          >
            B.Tech AI & ML student at KIET Group of Institutions. Bridging advanced full stack architecture with machine learning pipelines to deploy high-performance applications.
          </motion.p>

          {/* CTA Button Grid */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="mt-8 flex flex-wrap gap-4 items-center"
          >
            {/* Explore Work */}
            <MagneticButton>
              <button
                onClick={() => handleScrollTo("projects")}
                className="px-6 py-3 rounded-full font-display font-bold text-sm bg-gradient-to-r from-cyber-purple to-cyber-pink text-white flex items-center gap-2 cursor-pointer shadow-[0_0_25px_rgba(139,92,246,0.4)] hover:shadow-[0_0_35px_rgba(217,70,239,0.6)] transition-all duration-300 border border-white/10"
              >
                Explore Work
                <ArrowRight className="w-4 h-4" />
              </button>
            </MagneticButton>

            {/* SDE Resume */}
            <MagneticButton>
              <a
                href="/Ashok_Gangwar_SDE_Resume.pdf"
                download="Ashok_Gangwar_SDE_Resume.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="px-6 py-3 rounded-full font-display font-bold text-sm bg-slate-900/80 border border-slate-800 text-slate-200 hover:text-white hover:bg-slate-800 hover:border-cyber-purple/40 flex items-center gap-2 cursor-pointer transition-all duration-300 select-none shadow-[0_4px_20px_rgba(0,0,0,0.3)] hover:shadow-[0_0_15px_rgba(139,92,246,0.2)]"
              >
                SDE Resume
                <Terminal className="w-4 h-4 text-cyber-purple" />
              </a>
            </MagneticButton>

            {/* Data Analyst Resume */}
            <MagneticButton>
              <a
                href="/Ashok_Gangwar_Data_Resume.pdf"
                download="Ashok_Gangwar_Data_Resume.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="px-6 py-3 rounded-full font-display font-bold text-sm bg-slate-900/80 border border-slate-800 text-slate-200 hover:text-white hover:bg-slate-800 hover:border-cyber-pink/40 flex items-center gap-2 cursor-pointer transition-all duration-300 select-none shadow-[0_4px_20px_rgba(0,0,0,0.3)] hover:shadow-[0_0_15px_rgba(236,72,153,0.2)]"
              >
                Data Resume
                <Database className="w-4 h-4 text-cyber-pink" />
              </a>
            </MagneticButton>

            {/* Contact Me */}
            <MagneticButton>
              <button
                onClick={() => handleScrollTo("contact")}
                className="px-5 py-3 font-display font-semibold text-sm text-slate-400 hover:text-white transition-colors cursor-pointer flex items-center gap-1.5"
              >
                Contact Me
              </button>
            </MagneticButton>
          </motion.div>
        </div>

        {/* Right Column: Interactive 3D Orbit Node Sphere */}
        <div className="lg:col-span-5 flex justify-center items-center order-1 lg:order-2">
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1.2, ease: "easeOut" }}
            className="w-full max-w-[450px]"
          >
            <HologramSphere />
          </motion.div>
        </div>
        
      </div>

      {/* Down Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2, duration: 0.8 }}
        className="absolute bottom-6 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1 cursor-pointer select-none"
        onClick={() => handleScrollTo("about")}
      >
        <span className="font-mono text-[9px] tracking-widest text-slate-500 uppercase">
          SCROLL TO EXPLORE
        </span>
        <motion.div
          animate={{ y: [0, 6, 0] }}
          transition={{ repeat: Infinity, duration: 1.5, ease: "easeInOut" }}
        >
          <ChevronDown className="w-4 h-4 text-cyber-purple shadow-[0_0_5px_rgba(139,92,246,0.3)]" />
        </motion.div>
      </motion.div>
    </section>
  );
}
