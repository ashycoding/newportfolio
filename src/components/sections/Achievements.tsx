"use client";

import { motion } from "framer-motion";
import { Trophy, Code2, Cloud, Sparkles } from "lucide-react";

interface Achievement {
  stat: string;
  title: string;
  subtitle: string;
  desc: string;
  icon: React.ReactNode;
  glow: string;
  link?: string;
}

export default function Achievements() {
  const achievements: Achievement[] = [
    {
      stat: "350+",
      title: "LeetCode Solved",
      subtitle: "Data Structures & Algorithms",
      desc: "Solved complex challenges spanning dynamic programming, search trees, and relational graph mappings to build strong problem-solving logic.",
      icon: <Code2 className="w-5 h-5 text-cyber-purple" />,
      glow: "from-cyber-purple/15 to-transparent",
      link: "https://leetcode.com/u/ashok_codes/"
    },
    {
      stat: "AWS",
      title: "Data Certified",
      subtitle: "Data Engineer Associate",
      desc: "Validated skill sets in designing robust data lakes, running serverless analytics engines, and orchestrating ETL workflows.",
      icon: <Cloud className="w-5 h-5 text-neon-blue" />,
      glow: "from-neon-blue/15 to-transparent",
      link: "https://cp.certmetrics.com/amazon/en/public/verify/credential/94c40d45a53f41b1870feac93aff49d4"
    },
    {
      stat: "AWARD",
      title: "Best Cultural Male",
      subtitle: "KIET Institutions Recognition",
      desc: "Honored with the campus-wide cultural leadership recognition award, demonstrating strong communication, public speaking, and team management.",
      icon: <Trophy className="w-5 h-5 text-cyber-pink" />,
      glow: "from-cyber-pink/15 to-transparent"
    }
  ];

  return (
    <section id="achievements" className="relative py-24 sm:py-32 w-full overflow-hidden">
      {/* Background neon orbs */}
      <div className="absolute top-[30%] left-[-15%] w-[40rem] h-[40rem] rounded-full bg-cyber-purple/5 blur-[150px] pointer-events-none z-0" />
      <div className="absolute bottom-[20%] right-[-10%] w-[30rem] h-[30rem] rounded-full bg-cyber-pink/5 blur-[120px] pointer-events-none z-0" />

      <div className="max-w-7xl mx-auto px-6 sm:px-12 w-full relative z-10">
        
        {/* Section Header */}
        <div className="flex flex-col items-start mb-16 md:items-center md:text-center">
          <div className="flex items-center gap-2 mb-3">
            <span className="font-mono text-xs uppercase tracking-widest text-cyber-purple font-bold">07 // HIGHLIGHTS</span>
            <div className="w-12 h-[1px] bg-cyber-purple/40" />
          </div>
          <h2 className="text-3xl sm:text-5xl font-display font-black text-white tracking-tight">
            Key Achievements.
          </h2>
          <p className="text-sm sm:text-base text-slate-400 mt-4 max-w-xl font-normal leading-relaxed">
            Major academic milestones, competitive coding benchmarks, and campus leadership awards.
          </p>
        </div>

        {/* Achievements Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-12">
          {achievements.map((ach, index) => {
            const isLink = !!ach.link;
            const CardWrapper = isLink ? "a" : "div";
            
            return (
              <motion.div
                key={ach.title}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.6, delay: index * 0.15 }}
                className="group relative flex flex-col justify-between rounded-3xl p-[1px] bg-white/5 overflow-hidden min-h-[380px]"
              >
                {/* Dynamic corner gradient glow */}
                <div className={`absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 bg-gradient-to-br ${ach.glow} blur-xl pointer-events-none`} />

                {/* Main Card Content */}
                <CardWrapper
                  {...(isLink ? { href: ach.link, target: "_blank", rel: "noopener noreferrer" } : {})}
                  className={`relative flex-1 flex flex-col justify-between rounded-[23px] bg-[#080808]/90 p-8 border border-white/5 hover:border-white/10 transition-colors duration-300 z-10 ${
                    isLink ? "cursor-pointer" : ""
                  }`}
                >
                  
                  {/* Card Header (Icon & Label) */}
                  <div className="flex items-center justify-between mb-6">
                    <div className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center border border-white/10">
                      {ach.icon}
                    </div>
                    
                    <span className="flex items-center gap-1 text-[9px] font-mono text-slate-500 uppercase">
                      <Sparkles className="w-3 h-3 text-cyber-pink" />
                      {isLink ? "VERIFY_" : "ACH_NODE"}
                    </span>
                  </div>

                  {/* Big Stat Count */}
                  <div>
                    <h3 className="text-4xl sm:text-5xl font-display font-black tracking-tight text-white mb-2 group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-cyber-purple group-hover:to-cyber-pink transition-all duration-300">
                      {ach.stat}
                    </h3>
                    <h4 className="text-lg font-display font-extrabold text-white leading-tight flex items-center gap-1.5">
                      {ach.title}
                      {isLink && (
                        <span className="text-[9px] font-mono text-cyber-purple opacity-0 group-hover:opacity-100 transition-opacity duration-300">LINK_</span>
                      )}
                    </h4>
                    <p className="text-xs text-slate-400 font-mono mt-1 font-semibold">
                      {ach.subtitle}
                    </p>
                  </div>

                  {/* Stat Description */}
                  <p className="text-xs text-slate-400 leading-relaxed mt-6">
                    {ach.desc}
                  </p>

                </CardWrapper>
              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
