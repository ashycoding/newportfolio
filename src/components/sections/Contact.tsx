"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Mail, Linkedin, Github, Copy, Check, Sparkles, Database, Terminal, Code2 } from "lucide-react";
import MagneticButton from "../ui/MagneticButton";

export default function Contact() {
  const [copied, setCopied] = useState(false);
  const emailAddress = "gangwarashok09@gmail.com";

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(emailAddress);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <section id="contact" className="relative pt-32 pb-16 w-full overflow-hidden flex flex-col justify-between min-h-[90vh]">
      {/* Background neon elements */}
      <div className="absolute top-[40%] left-1/2 -translate-x-1/2 w-[40rem] h-[35rem] rounded-full bg-cyber-purple/10 blur-[150px] pointer-events-none z-0 animate-pulse-slow" />
      <div className="absolute bottom-[-10%] right-[-10%] w-[30rem] h-[30rem] rounded-full bg-cyber-pink/5 blur-[120px] pointer-events-none z-0" />

      <div className="max-w-7xl mx-auto px-6 sm:px-12 w-full relative z-10 my-auto">
        
        {/* Contact CTA Segment */}
        <div className="flex flex-col items-center text-center max-w-4xl mx-auto">
          
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="flex items-center gap-2 px-3 py-1.5 rounded-full border border-cyber-purple/35 bg-cyber-purple/10 backdrop-blur-md mb-8"
          >
            <span className="w-1.5 h-1.5 rounded-full bg-green-500 animate-ping" />
            <span className="font-mono text-xs tracking-widest text-slate-300 font-medium uppercase">
              OPEN FOR INTERNSHIPS & COLLABORATIONS
            </span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="text-4xl sm:text-6xl md:text-7xl lg:text-8xl font-display font-black tracking-tight leading-[1] text-white"
          >
            Let's Build<br />
            Something{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyber-purple via-cyber-pink to-cyber-purple drop-shadow-[0_0_35px_rgba(139,92,246,0.35)] font-display">
              Exceptional.
            </span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-slate-400 max-w-lg mt-8 text-sm sm:text-base leading-relaxed"
          >
            Have a project in mind, an internship opening, or just want to chat about AI models and software systems? Feel free to reach out.
          </motion.p>

          {/* Quick Click Copy Card */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.3 }}
            onClick={handleCopyEmail}
            className="mt-8 px-5 py-3 rounded-2xl glass-panel border border-white/5 hover:border-cyber-purple/40 hover:bg-cyber-purple/5 transition-all duration-300 flex items-center gap-3 cursor-pointer group shadow-[0_4px_20px_rgba(0,0,0,0.4)]"
          >
            <Mail className="w-4 h-4 text-cyber-purple group-hover:scale-110 transition-transform" />
            <span className="font-mono text-xs text-slate-300 group-hover:text-white transition-colors">
              {emailAddress}
            </span>
            <div className="w-7 h-7 rounded-lg bg-white/5 flex items-center justify-center border border-white/5 text-slate-400 group-hover:text-white transition-colors ml-1">
              {copied ? <Check className="w-3.5 h-3.5 text-green-400" /> : <Copy className="w-3.5 h-3.5" />}
            </div>
          </motion.div>

          {/* CTA Grid */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="mt-10 flex flex-wrap gap-4 justify-center items-center"
          >
            {/* Hire Me Email Link */}
            <MagneticButton>
              <a
                href={`mailto:${emailAddress}`}
                className="px-6 py-3 rounded-full font-display font-bold text-sm bg-gradient-to-r from-cyber-purple to-cyber-pink text-white flex items-center gap-2 cursor-pointer shadow-[0_0_20px_rgba(139,92,246,0.3)] hover:shadow-[0_0_30px_rgba(217,70,239,0.5)] transition-all duration-300"
              >
                Hire Me
                <Mail className="w-4 h-4" />
              </a>
            </MagneticButton>

            {/* SDE Resume */}
            <MagneticButton>
              <a
                href="/Ashok_Gangwar_SDE_Resume.pdf"
                download="Ashok_Gangwar_SDE_Resume.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="px-6 py-3 rounded-full font-display font-bold text-sm bg-[#080808]/80 border border-white/5 text-slate-300 hover:text-white hover:bg-white/5 hover:border-cyber-purple/40 flex items-center gap-2 cursor-pointer transition-colors duration-300"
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
                className="px-6 py-3 rounded-full font-display font-bold text-sm bg-[#080808]/80 border border-white/5 text-slate-300 hover:text-white hover:bg-white/5 hover:border-cyber-pink/40 flex items-center gap-2 cursor-pointer transition-colors duration-300"
              >
                Data Resume
                <Database className="w-4 h-4 text-cyber-pink" />
              </a>
            </MagneticButton>

            {/* LinkedIn */}
            <MagneticButton>
              <a
                href="https://www.linkedin.com/in/gangwarashok/"
                target="_blank"
                rel="noopener noreferrer"
                className="px-6 py-3 rounded-full font-display font-bold text-sm bg-[#080808]/80 border border-white/5 text-slate-300 hover:text-white hover:bg-white/5 flex items-center gap-2 cursor-pointer transition-colors duration-300"
              >
                Connect on LinkedIn
                <Linkedin className="w-4 h-4" />
              </a>
            </MagneticButton>
          </motion.div>

        </div>

      </div>

      {/* Footer Meta Credits */}
      <div className="max-w-7xl mx-auto px-6 sm:px-12 w-full mt-24">
        <div className="border-t border-white/5 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2 text-slate-500 font-mono text-[10px]">
            <Sparkles className="w-3.5 h-3.5 text-cyber-purple" />
            <span>ASHOK_GANGWAR // PORTFOLIO_V2.0</span>
          </div>

          <div className="flex items-center gap-6 text-[10px] font-mono text-slate-500">
            <a href="https://github.com/ashycoding" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors flex items-center gap-1">
              <Github className="w-3.5 h-3.5" /> GITHUB
            </a>
            <a href="https://www.linkedin.com/in/gangwarashok/" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors flex items-center gap-1">
              <Linkedin className="w-3.5 h-3.5" /> LINKEDIN
            </a>
            <a href="https://leetcode.com/u/ashok_codes/" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors flex items-center gap-1">
              <Code2 className="w-3.5 h-3.5" /> LEETCODE
            </a>
          </div>

          <span className="text-[10px] font-mono text-slate-600">
            © {new Date().getFullYear()} Ashok Gangwar. All rights reserved.
          </span>
        </div>
      </div>
    </section>
  );
}
