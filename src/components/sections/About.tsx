"use client";

import { motion, Variants } from "framer-motion";
import { GraduationCap, MapPin, Award, BookOpen, Compass } from "lucide-react";

export default function About() {
  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.1
      }
    }
  };

  const itemVariants: Variants = {
    hidden: { y: 30, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: { type: "spring", stiffness: 100, damping: 18 }
    }
  };


  return (
    <section id="about" className="relative min-h-screen w-full py-24 sm:py-32 flex items-center justify-center overflow-hidden">
      {/* Background neon orbs */}
      <div className="absolute top-[40%] right-[-10%] w-[30rem] h-[30rem] rounded-full bg-cyber-purple/5 blur-[120px] pointer-events-none z-0" />
      <div className="absolute bottom-[10%] left-[-5%] w-[25rem] h-[25rem] rounded-full bg-cyber-pink/5 blur-[110px] pointer-events-none z-0" />

      <div className="max-w-7xl mx-auto px-6 sm:px-12 w-full relative z-10">
        
        {/* Section Header */}
        <div className="flex flex-col items-start mb-16">
          <div className="flex items-center gap-2 mb-3">
            <span className="font-mono text-xs uppercase tracking-widest text-cyber-purple font-bold">01 // NARRATIVE</span>
            <div className="w-12 h-[1px] bg-cyber-purple/40" />
          </div>
          <h2 className="text-3xl sm:text-5xl font-display font-black text-white tracking-tight">
            Engineering with Purpose.
          </h2>
        </div>

        {/* Content Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center"
        >
          {/* Left Column: Glassmorphic Photo Frame & Info Card */}
          <div className="lg:col-span-5 flex flex-col items-center lg:items-start gap-8">
            {/* Holographic Frame */}
            <motion.div
              variants={itemVariants}
              className="relative group w-full max-w-[340px] aspect-[4/5] rounded-3xl p-1 bg-gradient-to-tr from-cyber-purple/40 via-white/5 to-cyber-pink/40 shadow-2xl overflow-hidden"
            >
              {/* Animated Border Shimmer */}
              <div className="absolute inset-0 bg-gradient-to-tr from-cyber-purple via-cyber-pink to-cyber-purple opacity-20 blur-xl group-hover:opacity-40 transition-opacity duration-500" />
              
              <div className="relative w-full h-full rounded-[20px] overflow-hidden bg-black/60">
                <img
                  src="/assets/IMG_2144.JPG"
                  alt="Ashok Gangwar"
                  className="w-full h-full object-cover object-center grayscale hover:grayscale-0 contrast-[1.05] transition-all duration-700 ease-out scale-[1.02] group-hover:scale-105"
                />
                
                {/* Diagonal Shine Overlay */}
                <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/10 to-transparent translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-1000 ease-out pointer-events-none" />
                
                {/* Neon glow ring */}
                <div className="absolute inset-0 border border-white/10 rounded-[20px] pointer-events-none group-hover:border-cyber-purple/30 transition-colors duration-300" />
              </div>
            </motion.div>

            {/* Quick Stats Panel */}
            <motion.div
              variants={itemVariants}
              className="w-full max-w-[340px] glass-panel p-5 rounded-2xl border border-white/5 flex flex-col gap-4"
            >
              <div className="flex items-center gap-3 text-slate-300 text-sm font-medium">
                <MapPin className="w-4 h-4 text-cyber-pink shadow-[0_0_5px_rgba(217,70,239,0.5)]" />
                <span>Ghaziabad, India</span>
              </div>
              <div className="h-[1px] bg-white/5" />
              <div className="flex items-center gap-3 text-slate-300 text-sm font-medium">
                <GraduationCap className="w-4 h-4 text-cyber-purple shadow-[0_0_5px_rgba(139,92,246,0.5)]" />
                <div>
                  <p className="font-bold">B.Tech AI & ML</p>
                  <p className="text-xs text-slate-400">KIET Group of Institutions</p>
                </div>
              </div>
              <div className="h-[1px] bg-white/5" />
              <div className="flex items-center gap-3 text-slate-300 text-sm font-medium">
                <Award className="w-4 h-4 text-neon-blue shadow-[0_0_5px_rgba(6,182,212,0.5)]" />
                <span>Academic Record: 8.3 CGPA</span>
              </div>
            </motion.div>
          </div>

          {/* Right Column: Narrative Story & Key Pillars */}
          <div className="lg:col-span-7 flex flex-col gap-8 text-left">
            <motion.div variants={itemVariants} className="flex flex-col gap-5">
              <h3 className="text-xl sm:text-2xl font-display font-extrabold text-slate-100">
                Bridging Algorithmic Intelligence with Enterprise-Grade Software.
              </h3>
              <p className="text-base text-slate-400 font-normal leading-relaxed">
                I am an aspiring software engineer specializing in Artificial Intelligence and Machine Learning. My approach is centered on writing clean, scalable Java and JavaScript architectures while applying mathematical modeling to parse, visualize, and predict data outcomes.
              </p>
              <p className="text-base text-slate-400 font-normal leading-relaxed">
                Rather than treating software development and data analytics as disjointed fields, I consolidate them. I build complete pipelines—from backend microservices using Spring Boot, to analytical reporting using Python and Power BI, down to rich front-end user experiences.
              </p>
            </motion.div>

            {/* Core Values Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-4">
              
              {/* Card 1: Problem Solving */}
              <motion.div
                variants={itemVariants}
                className="glass-panel p-5 rounded-xl border border-white/5 hover:border-cyber-purple/30 transition-all duration-300 group cursor-pointer"
              >
                <a
                  href="https://leetcode.com/u/ashok_codes/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block w-full h-full"
                >
                  <div className="w-8 h-8 rounded-lg bg-cyber-purple/10 flex items-center justify-center mb-3 border border-cyber-purple/20 group-hover:bg-cyber-purple/20 transition-colors">
                    <Compass className="w-4 h-4 text-cyber-purple" />
                  </div>
                  <h4 className="font-display font-bold text-sm text-slate-200 mb-1.5 flex items-center gap-1">
                    Algorithmic Reasoning
                    <span className="text-[9px] font-mono text-cyber-purple opacity-0 group-hover:opacity-100 transition-opacity duration-300">LINK_</span>
                  </h4>
                  <p className="text-xs text-slate-400 leading-relaxed">
                    Active problem solver with 350+ LeetCode milestones. Deep focus on data structures, complexity analysis, and mathematical logic.
                  </p>
                </a>
              </motion.div>

              {/* Card 2: Continuous Learning */}
              <motion.div
                variants={itemVariants}
                className="glass-panel p-5 rounded-xl border border-white/5 hover:border-cyber-pink/30 transition-all duration-300 group"
              >
                <div className="w-8 h-8 rounded-lg bg-cyber-pink/10 flex items-center justify-center mb-3 border border-cyber-pink/20 group-hover:bg-cyber-pink/20 transition-colors">
                  <BookOpen className="w-4 h-4 text-cyber-pink" />
                </div>
                <h4 className="font-display font-bold text-sm text-slate-200 mb-1.5">Continuous Learning</h4>
                <p className="text-xs text-slate-400 leading-relaxed">
                  Certified AWS Cloud Practitioner & Data Engineer Associate. Constantly expanding horizons from cloud deployment to systems engineering.
                </p>
              </motion.div>
              
            </div>
          </div>
          
        </motion.div>

      </div>
    </section>
  );
}
