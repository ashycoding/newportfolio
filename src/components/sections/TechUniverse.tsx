"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Code, Layout, Cpu, Database, BarChart3, Cloud, Settings, Terminal, Radio } from "lucide-react";

interface Category {
  id: string;
  name: string;
  icon: React.ReactNode;
  skills: string[];
  color: string; // Tailwind class
  glowColor: string; // CSS color
  description: string;
}

export default function TechUniverse() {
  const [activeCategory, setActiveCategory] = useState<string>("programming");

  const categories: Category[] = [
    {
      id: "programming",
      name: "Programming",
      icon: <Code className="w-5 h-5" />,
      skills: ["Java", "Python", "SQL", "JavaScript"],
      color: "text-cyber-purple border-cyber-purple/30 bg-cyber-purple/5",
      glowColor: "#8b5cf6",
      description: "Foundation languages used for scripting algorithmic data models, setting database structures, and creating complex system execution flows."
    },
    {
      id: "frontend",
      name: "Frontend",
      icon: <Layout className="w-5 h-5" />,
      skills: ["React", "Tailwind CSS", "HTML5", "CSS3"],
      color: "text-cyber-pink border-cyber-pink/30 bg-cyber-pink/5",
      glowColor: "#d946ef",
      description: "UI frameworks and styling engines that I use to design high-performance responsive web pages, interactive animations, and custom cursors."
    },
    {
      id: "backend",
      name: "Backend",
      icon: <Cpu className="w-5 h-5" />,
      skills: ["Spring Boot", "Node.js", "Express.js"],
      color: "text-neon-blue border-neon-blue/30 bg-neon-blue/5",
      glowColor: "#06b6d4",
      description: "Application logic frameworks and runtime systems built to process secure REST API actions, handle request routers, and orchestrate calculations."
    },
    {
      id: "databases",
      name: "Databases",
      icon: <Database className="w-5 h-5" />,
      skills: ["MongoDB", "MySQL", "Firebase"],
      color: "text-cyber-purple border-cyber-purple/30 bg-cyber-purple/5",
      glowColor: "#8b5cf6",
      description: "NoSQL and relational databases used to build secure storage solutions, indexing queries, and establishing relational table hierarchies."
    },
    {
      id: "analytics",
      name: "Analytics",
      icon: <BarChart3 className="w-5 h-5" />,
      skills: ["Power BI", "Tableau", "Pandas", "NumPy", "Scikit-Learn"],
      color: "text-cyber-pink border-cyber-pink/30 bg-cyber-pink/5",
      glowColor: "#d946ef",
      description: "Data intelligence packages used to shape raw data matrices, complete exploratory studies, compute models, and report visual executive telemetry."
    },
    {
      id: "cloud",
      name: "Cloud",
      icon: <Cloud className="w-5 h-5" />,
      skills: ["AWS", "Docker"],
      color: "text-neon-blue border-neon-blue/30 bg-neon-blue/5",
      glowColor: "#06b6d4",
      description: "Cloud computing and hosting structures designed to orchestrate serverless analytics pipelines, manage app containers, and handle server scaling."
    },
    {
      id: "tools",
      name: "Tools",
      icon: <Settings className="w-5 h-5" />,
      skills: ["Git", "GitHub", "Postman", "VS Code"],
      color: "text-cyber-purple border-cyber-purple/30 bg-cyber-purple/5",
      glowColor: "#8b5cf6",
      description: "Version tracking ecosystems, automated API testing benches, container scripts, and customized IDE tools for collaborative coding."
    }
  ];

  const currentCategory = categories.find((c) => c.id === activeCategory) || categories[0];

  return (
    <section id="tech-universe" className="relative py-24 sm:py-32 w-full overflow-hidden">
      {/* Glow Orbs */}
      <div className="absolute top-[30%] right-[-10%] w-[35rem] h-[35rem] rounded-full bg-cyber-purple/5 blur-[130px] pointer-events-none z-0" />
      <div className="absolute bottom-[20%] left-[-15%] w-[35rem] h-[35rem] rounded-full bg-cyber-pink/5 blur-[130px] pointer-events-none z-0" />

      <div className="max-w-7xl mx-auto px-6 sm:px-12 w-full relative z-10">
        
        {/* Section Header */}
        <div className="flex flex-col items-start mb-16">
          <div className="flex items-center gap-2 mb-3">
            <span className="font-mono text-xs uppercase tracking-widest text-cyber-purple font-bold">04 // ORBITS</span>
            <div className="w-12 h-[1px] bg-cyber-purple/40" />
          </div>
          <h2 className="text-3xl sm:text-5xl font-display font-black text-white tracking-tight">
            The Tech Universe.
          </h2>
          <p className="text-sm sm:text-base text-slate-400 mt-4 max-w-xl font-normal leading-relaxed">
            Click on any stack category in the network console to initialize the neural transmitter and project child skill nodes.
          </p>
        </div>

        {/* Dashboard Constellation Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch mt-12">
          
          {/* Left Panel: Category Console Selection */}
          <div className="lg:col-span-4 flex flex-col gap-3 justify-center">
            <p className="font-mono text-[10px] tracking-widest text-slate-500 uppercase px-2 mb-1">
              SYSTEM SELECTION MODULE
            </p>
            {categories.map((cat) => {
              const isActive = cat.id === activeCategory;
              return (
                <motion.div
                  key={cat.id}
                  onClick={() => setActiveCategory(cat.id)}
                  whileHover={{ x: 6 }}
                  className={`w-full p-4 rounded-xl border flex items-center justify-between cursor-pointer transition-all duration-300 ${
                    isActive
                      ? `border-white/10 bg-white/5`
                      : "border-white/5 bg-[#080808]/40 hover:bg-white/5 hover:border-white/10"
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <div
                      className={`w-9 h-9 rounded-lg flex items-center justify-center border transition-all duration-300 ${
                        isActive ? cat.color : "text-slate-400 border-white/5 bg-white/5"
                      }`}
                      style={{
                        boxShadow: isActive ? `0 0 10px ${cat.glowColor}33` : "none"
                      }}
                    >
                      {cat.icon}
                    </div>
                    <span className={`font-display font-bold text-sm transition-colors duration-300 ${
                      isActive ? "text-white" : "text-slate-400 hover:text-slate-200"
                    }`}>
                      {cat.name}
                    </span>
                  </div>
                  
                  {isActive && (
                    <motion.div
                      layoutId="nav-glow-indicator-tech"
                      className="w-1.5 h-1.5 rounded-full bg-cyber-purple shadow-[0_0_8px_#8b5cf6]"
                    />
                  )}
                </motion.div>
              );
            })}
          </div>

          {/* Right Panel: Holographic Quantum Center Visualization */}
          <div className="lg:col-span-8 glass-panel p-8 sm:p-10 rounded-3xl border border-white/5 relative flex flex-col justify-between overflow-hidden min-h-[450px]">
            {/* Visual scan lines */}
            <div className="absolute inset-0 bg-[linear-gradient(rgba(18,16,16,0)_50%,rgba(0,0,0,0.25)_50%),linear-gradient(90deg,rgba(255,0,0,0.06),rgba(0,255,0,0.02),rgba(0,0,255,0.06))] bg-[length:100%_4px,3px_100%] opacity-15 pointer-events-none" />

            {/* Detail Overview Card (Top) */}
            <div className="relative z-10 max-w-xl">
              <div className="flex items-center gap-2 mb-2">
                <Radio className="w-3.5 h-3.5 animate-pulse text-cyber-purple" />
                <span className="font-mono text-[9px] tracking-widest text-slate-500 uppercase">
                  ACTIVE TRANSMISSION // DATA FLOW
                </span>
              </div>
              <h3 className="text-xl font-display font-black text-white">
                {currentCategory.name} Overview
              </h3>
              <p className="text-xs text-slate-400 leading-relaxed mt-2.5">
                {currentCategory.description}
              </p>
            </div>

            {/* Core Visualization & Radial SVG (Middle) */}
            <div className="relative w-full h-[220px] flex items-center justify-center select-none mt-4">
              
              {/* Category Center Core */}
              <motion.div
                animate={{
                  scale: [1, 1.05, 1],
                  boxShadow: [
                    `0 0 20px ${currentCategory.glowColor}22`,
                    `0 0 35px ${currentCategory.glowColor}44`,
                    `0 0 20px ${currentCategory.glowColor}22`
                  ]
                }}
                transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
                className="w-14 h-14 rounded-full bg-slate-900 border-2 flex items-center justify-center z-20"
                style={{ borderColor: currentCategory.glowColor }}
              >
                <div
                  className="w-5 h-5 transition-colors duration-300"
                  style={{ color: currentCategory.glowColor }}
                >
                  {currentCategory.icon}
                </div>
              </motion.div>

              {/* Connecting SVG Laser Lines */}
              <svg className="absolute inset-0 w-full h-full pointer-events-none z-0">
                {currentCategory.skills.map((_, idx) => {
                  const angle = (idx / currentCategory.skills.length) * 2 * Math.PI - Math.PI / 2;
                  const endX = 140 * Math.cos(angle);
                  const endY = 80 * Math.sin(angle);
                  
                  return (
                    <motion.g
                      key={idx}
                      className="origin-center"
                    >
                      <line
                        x1="50%"
                        y1="50%"
                        x2={`calc(50% + ${endX}px)`}
                        y2={`calc(50% + ${endY}px)`}
                        stroke={currentCategory.glowColor}
                        strokeWidth="1"
                        strokeDasharray="4,4"
                        opacity="0.3"
                      />
                    </motion.g>
                  );
                })}
              </svg>

              {/* Projected Skills Constellation */}
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeCategory}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="absolute inset-0 w-full h-full flex items-center justify-center"
                >
                  {currentCategory.skills.map((skill, idx) => {
                    const angle = (idx / currentCategory.skills.length) * 2 * Math.PI - Math.PI / 2;
                    const endX = 140 * Math.cos(angle);
                    const endY = 80 * Math.sin(angle);

                    return (
                      <motion.div
                        key={skill}
                        initial={{ scale: 0, x: 0, y: 0 }}
                        animate={{ scale: 1, x: endX, y: endY }}
                        exit={{ scale: 0, x: 0, y: 0 }}
                        transition={{
                          type: "spring",
                          stiffness: 120,
                          damping: 14,
                          delay: idx * 0.05
                        }}
                        whileHover={{ scale: 1.1 }}
                        className="absolute w-20 sm:w-24 h-9 flex items-center justify-center text-[10px] sm:text-xs font-mono font-bold text-white rounded-lg border glass-panel z-30 transition-all duration-300"
                        style={{
                          borderColor: `${currentCategory.glowColor}25`,
                          boxShadow: `0 0 10px ${currentCategory.glowColor}10`
                        }}
                      >
                        {/* Subtle neon glowing backing */}
                        <div
                          className="absolute inset-0 opacity-0 hover:opacity-10 transition-opacity duration-300 rounded-lg pointer-events-none"
                          style={{ backgroundColor: currentCategory.glowColor }}
                        />
                        <span>{skill}</span>
                      </motion.div>
                    );
                  })}
                </motion.div>
              </AnimatePresence>

            </div>

            {/* Bottom Status Feed */}
            <div className="border-t border-white/5 pt-4 flex items-center justify-between text-[9px] font-mono text-slate-500 relative z-10 mt-4">
              <span>CORE_READY: true</span>
              <span>CONSTELLATION: OK</span>
              <span>NEURAL_TRANSMITTER: ACTIVE</span>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
