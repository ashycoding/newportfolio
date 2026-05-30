"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Database, Code2, ArrowUpRight, CheckCircle2 } from "lucide-react";

interface CardProps {
  title: string;
  subtitle: string;
  icon: React.ReactNode;
  tags: string[];
  glowClass: string;
  description: string;
  highlights: string[];
}

function CareerCard({ title, subtitle, icon, tags, glowClass, description, highlights }: CardProps) {
  const [tilt, setTilt] = useState({ rotateX: 0, rotateY: 0 });
  const [isHovered, setIsHovered] = useState(false);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const card = e.currentTarget;
    const rect = card.getBoundingClientRect();
    const width = rect.width;
    const height = rect.height;
    // Mouse coordinates relative to card center
    const mouseX = e.clientX - rect.left - width / 2;
    const mouseY = e.clientY - rect.top - height / 2;
    
    // Max 8 degrees tilt
    const rX = -(mouseY / (height / 2)) * 6;
    const rY = (mouseX / (width / 2)) * 6;
    
    setTilt({ rotateX: rX, rotateY: rY });
  };

  const handleMouseLeave = () => {
    setTilt({ rotateX: 0, rotateY: 0 });
    setIsHovered(false);
  };

  return (
    <motion.div
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      onMouseEnter={() => setIsHovered(true)}
      className="relative flex flex-col w-full min-h-[500px] rounded-3xl p-[1px] bg-white/5 overflow-hidden cursor-pointer select-none"
      style={{
        transformStyle: "preserve-3d",
        perspective: 1000
      }}
      animate={{
        rotateX: tilt.rotateX,
        rotateY: tilt.rotateY,
        boxShadow: isHovered ? "0 10px 40px -10px rgba(139, 92, 246, 0.15)" : "0 5px 20px -10px rgba(0,0,0,0)"
      }}
      transition={{ type: "spring", stiffness: 180, damping: 18 }}
    >
      {/* Dynamic background glow ring */}
      <div className={`absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 bg-gradient-to-br ${glowClass} blur-xl pointer-events-none`} />

      {/* Card Content Container */}
      <div className="relative flex-1 flex flex-col rounded-[23px] bg-[#080808]/90 p-8 sm:p-10 border border-white/5 hover:border-white/10 transition-colors duration-300 z-10">
        
        {/* Card Header */}
        <div className="flex justify-between items-start mb-6">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-2xl bg-white/5 flex items-center justify-center border border-white/10 group-hover:border-white/20 transition-all duration-300">
              {icon}
            </div>
            <div>
              <p className="font-mono text-xs uppercase tracking-widest text-slate-500">{subtitle}</p>
              <h3 className="text-xl sm:text-2xl font-display font-extrabold text-white mt-0.5">{title}</h3>
            </div>
          </div>
          <motion.div
            animate={{ rotate: isHovered ? 45 : 0 }}
            transition={{ type: "spring", stiffness: 200, damping: 15 }}
            className="w-8 h-8 rounded-full bg-white/5 flex items-center justify-center text-slate-400 group-hover:text-white transition-colors"
          >
            <ArrowUpRight className="w-4 h-4" />
          </motion.div>
        </div>

        {/* Narrative Description */}
        <p className="text-sm text-slate-400 leading-relaxed mb-6">
          {description}
        </p>

        {/* Action highlights */}
        <div className="flex flex-col gap-3 mb-8">
          {highlights.map((highlight, idx) => (
            <div key={idx} className="flex items-center gap-2.5 text-xs text-slate-300 font-medium">
              <CheckCircle2 className="w-4 h-4 text-cyber-purple shrink-0" />
              <span>{highlight}</span>
            </div>
          ))}
        </div>

        {/* Space Spacer */}
        <div className="flex-1" />

        {/* Expandable/Glowing Tag Grid */}
        <div className="mt-6">
          <p className="font-mono text-[10px] tracking-wider text-slate-500 uppercase mb-3">Core Stack & Methodology</p>
          <div className="flex flex-wrap gap-2">
            {tags.map((tag) => (
              <motion.span
                key={tag}
                whileHover={{ scale: 1.05, y: -2 }}
                className="px-3 py-1.5 rounded-lg text-xs font-mono font-semibold bg-white/5 border border-white/5 text-slate-300 hover:border-cyber-purple/30 hover:bg-cyber-purple/5 hover:text-white transition-colors duration-200"
              >
                {tag}
              </motion.span>
            ))}
          </div>
        </div>

      </div>
    </motion.div>
  );
}

export default function CareerPaths() {
  const paths = [
    {
      title: "Data Analytics",
      subtitle: "Pipeline // Analytics",
      icon: <Database className="w-5 h-5 text-cyber-pink shadow-[0_0_10px_#d946ef]" />,
      glowClass: "from-cyber-pink/15 to-transparent",
      description: "Extracting intelligence from datasets, compiling advanced statistical models, and formulating interactive reporting maps to enable data-driven business choices.",
      highlights: [
        "Interactive Power BI & Tableau dashboards",
        "Exploratory Data Analysis (EDA) pipelines",
        "Predictive Modeling & Statistical Machine Learning"
      ],
      tags: ["Python", "SQL", "Power BI", "Tableau", "Pandas", "NumPy", "Machine Learning", "EDA", "Business Intelligence"]
    },
    {
      title: "Software Engineering",
      subtitle: "Systems // Architecture",
      icon: <Code2 className="w-5 h-5 text-cyber-purple shadow-[0_0_10px_#8b5cf6]" />,
      glowClass: "from-cyber-purple/15 to-transparent",
      description: "Structuring scalable, secure enterprise architectures. Connecting Java microservice structures with client-side reactive frameworks and secure DB configurations.",
      highlights: [
        "Java Developer Internship at Codec Technologies",
        "Spring Boot & Node.js backend pipelines",
        "Dockerized containerization & AWS cloud deployment"
      ],
      tags: ["Java", "Spring Boot", "React", "Node.js", "Express.js", "MongoDB", "MySQL", "Docker", "AWS"]
    }
  ];

  return (
    <section id="career-paths" className="relative py-24 sm:py-32 w-full overflow-hidden">
      {/* Background radial gradient */}
      <div className="absolute top-[20%] left-[50%] -translate-x-1/2 w-[35rem] h-[35rem] rounded-full bg-cyber-purple/5 blur-[120px] pointer-events-none z-0" />
      
      <div className="max-w-7xl mx-auto px-6 sm:px-12 w-full relative z-10">
        
        {/* Section Title */}
        <div className="flex flex-col items-start mb-16">
          <div className="flex items-center gap-2 mb-3">
            <span className="font-mono text-xs uppercase tracking-widest text-cyber-purple font-bold">02 // CHANNELS</span>
            <div className="w-12 h-[1px] bg-cyber-purple/40" />
          </div>
          <h2 className="text-3xl sm:text-5xl font-display font-black text-white tracking-tight">
            Dual Disciplines.
          </h2>
          <p className="text-sm sm:text-base text-slate-400 mt-4 max-w-xl font-normal leading-relaxed">
            I split my focus into two core competencies. Data analytics allows me to study system flows and outcomes, while software engineering gives me the tools to build them.
          </p>
        </div>

        {/* Dual Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12 mt-12">
          {paths.map((path, idx) => (
            <motion.div
              key={path.title}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6, delay: idx * 0.2 }}
              className="group"
            >
              <CareerCard {...path} />
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
