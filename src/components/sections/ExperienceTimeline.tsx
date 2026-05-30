"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform, useSpring } from "framer-motion";
import { Briefcase, Calendar, GraduationCap, Award, Flame } from "lucide-react";

interface TimelineItemProps {
  year: string;
  title: string;
  subtitle: string;
  description: string[];
  icon: React.ReactNode;
  align: "left" | "right";
}

function TimelineCard({ year, title, subtitle, description, icon, align }: TimelineItemProps) {
  const isLeft = align === "left";

  return (
    <div className={`relative flex flex-col md:flex-row w-full mb-12 md:mb-16 items-center ${isLeft ? "md:flex-row-reverse" : ""}`}>
      {/* Spacer to push card to side */}
      <div className="hidden md:block w-1/2" />

      {/* Vertical Line Anchor Node */}
      <div className="absolute left-[20px] md:left-1/2 md:-translate-x-1/2 w-9 h-9 rounded-full bg-[#030303] border-2 border-cyber-purple flex items-center justify-center z-20 shadow-[0_0_10px_rgba(139,92,246,0.3)]">
        {icon}
      </div>

      {/* Card Content */}
      <motion.div
        initial={{ opacity: 0, x: isLeft ? -50 : 50 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true, margin: "-120px" }}
        transition={{ type: "spring", stiffness: 100, damping: 18 }}
        className="w-full md:w-[45%] pl-12 md:pl-0 md:px-8 relative z-10"
      >
        <div className="glass-panel p-6 rounded-2xl border border-white/5 hover:border-cyber-purple/20 transition-all duration-300 group relative">
          {/* Subtle glow corner */}
          <div className="absolute top-0 right-0 w-24 h-24 bg-cyber-purple/5 blur-2xl rounded-full pointer-events-none group-hover:bg-cyber-purple/10 transition-colors" />

          {/* Time Tag */}
          <div className="flex items-center gap-2 mb-3">
            <Calendar className="w-3.5 h-3.5 text-cyber-pink shadow-[0_0_5px_rgba(217,70,239,0.4)]" />
            <span className="font-mono text-xs font-bold text-transparent bg-clip-text bg-gradient-to-r from-cyber-purple to-cyber-pink tracking-wider">
              {year}
            </span>
          </div>

          <h3 className="text-lg font-display font-extrabold text-white leading-tight">
            {title}
          </h3>
          <p className="text-xs text-slate-400 font-mono mt-1 font-semibold">
            {subtitle}
          </p>

          <ul className="mt-4 flex flex-col gap-2">
            {description.map((item, idx) => (
              <li key={idx} className="text-xs text-slate-400 leading-relaxed list-disc list-inside">
                {item}
              </li>
            ))}
          </ul>
        </div>
      </motion.div>
    </div>
  );
}

export default function ExperienceTimeline() {
  const containerRef = useRef<HTMLDivElement>(null);
  
  // Track scroll inside timeline container
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end end"]
  });

  // Smooth scroll progression line height
  const scaleY = useSpring(scrollYProgress, {
    stiffness: 80,
    damping: 25,
    restDelta: 0.001
  });

  const timelineData: Omit<TimelineItemProps, "align">[] = [
    {
      year: "NOW",
      title: "Full Stack & AI Engineer Focus",
      subtitle: "Independent Exploration & Research",
      description: [
        "Constructing scalable, microservice-based Full Stack applications",
        "Deploying ML pipelines, optimizing data ingestion queries, and tuning neural nets",
        "Preparing for advanced enterprise internships and engineering roles"
      ],
      icon: <Flame className="w-4 h-4 text-cyber-pink" />
    },
    {
      year: "2026",
      title: "AWS Certified Data Engineer Associate",
      subtitle: "Amazon Web Services (AWS)",
      description: [
        "Earned professional-level credentials on data storage, ingestion pipelines, and querying",
        "Mastered serverless analytics architecture using AWS Glue, Athena, Redshift, and Kinesis",
        "Designed cost-efficient secure data lake structures inside AWS S3"
      ],
      icon: <Award className="w-4 h-4 text-neon-blue" />
    },
    {
      year: "2025",
      title: "Java Developer Intern",
      subtitle: "Codec Technologies",
      description: [
        "Co-designed backend enterprise REST microservices using Java and Spring Boot frameworks",
        "Configured secure Relational Database management schemas using MySQL & Hibernate ORM",
        "Refactored code execution patterns, optimizing API speed thresholds by over 15%"
      ],
      icon: <Briefcase className="w-4 h-4 text-cyber-purple" />
    },
    {
      year: "2025",
      title: "Data Analytics Virtual Experience",
      subtitle: "Deloitte",
      description: [
        "Simulated enterprise operations mapping data analytics tasks to business strategic goals",
        "Prepared database modeling frameworks and performed analytical telemetry for client mockups",
        "Formatted actionable PowerPoint summaries presenting visual telemetry insights to executives"
      ],
      icon: <Award className="w-4 h-4 text-cyber-pink" />
    },
    {
      year: "2025",
      title: "Data Visualization Virtual Experience",
      subtitle: "Tata Group",
      description: [
        "Refined visualizations matching visual cues to senior business officer data demands",
        "Formulated Power BI dashboard layouts analyzing metric variances across regions and segments",
        "Analyzed commercial datasets, translating raw arrays into business intelligence charts"
      ],
      icon: <Award className="w-4 h-4 text-neon-blue" />
    },
    {
      year: "2024",
      title: "B.Tech in Artificial Intelligence & Machine Learning",
      subtitle: "KIET Group of Institutions // Ghaziabad, India",
      description: [
        "Initiated coursework focusing on algorithms, deep learning models, and system engineering",
        "Maintained strong academic performance, achieving a cumulative GPA score of 8.3",
        "Explored core computer science concepts: Data Structures, RDBMS, and Discrete Mathematics"
      ],
      icon: <GraduationCap className="w-4 h-4 text-cyber-purple" />
    }
  ];

  return (
    <section id="timeline" className="relative py-24 sm:py-32 w-full overflow-hidden" ref={containerRef}>
      {/* Decorative neon gradient orbs */}
      <div className="absolute top-[30%] left-[-15%] w-[40rem] h-[40rem] rounded-full bg-cyber-pink/5 blur-[160px] pointer-events-none z-0" />
      <div className="absolute bottom-[20%] right-[-10%] w-[30rem] h-[30rem] rounded-full bg-cyber-purple/5 blur-[120px] pointer-events-none z-0" />

      <div className="max-w-7xl mx-auto px-6 sm:px-12 w-full relative z-10">
        
        {/* Section Header */}
        <div className="flex flex-col items-start mb-20 md:items-center md:text-center">
          <div className="flex items-center gap-2 mb-3">
            <span className="font-mono text-xs uppercase tracking-widest text-cyber-purple font-bold">03 // TIMELINE</span>
            <div className="w-12 h-[1px] bg-cyber-purple/40" />
          </div>
          <h2 className="text-3xl sm:text-5xl font-display font-black text-white tracking-tight">
            Journey & Milestones.
          </h2>
          <p className="text-sm sm:text-base text-slate-400 mt-4 max-w-xl font-normal leading-relaxed">
            A chronological timeline of my academic background, industry internships, cloud certifications, and practical virtual training experiences.
          </p>
        </div>

        {/* Timeline Container */}
        <div className="relative max-w-5xl mx-auto mt-16 md:mt-24">
          
          {/* Static Track Line (Dark) */}
          <div className="absolute left-[20px] md:left-1/2 md:-translate-x-1/2 top-0 bottom-0 w-[2px] bg-white/5" />
          
          {/* Scroll-Linked Glowing Line */}
          <motion.div
            className="absolute left-[20px] md:left-1/2 md:-translate-x-1/2 top-0 bottom-0 w-[2px] bg-gradient-to-b from-cyber-purple via-cyber-pink to-cyber-purple origin-top shadow-[0_0_8px_rgba(139,92,246,0.5)]"
            style={{
              scaleY,
              transformOrigin: "top"
            }}
          />

          {/* Cards Loop */}
          <div className="relative">
            {timelineData.map((item, index) => (
              <TimelineCard
                key={item.year + "-" + index}
                {...item}
                align={index % 2 === 0 ? "left" : "right"}
              />
            ))}
          </div>
          
        </div>

      </div>
    </section>
  );
}
