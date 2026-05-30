"use client";

import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Download, ChevronDown, Terminal, Database } from "lucide-react";
import MagneticButton from "./MagneticButton";

interface ResumeDropdownProps {
  label?: string;
  align?: "left" | "right" | "center";
}

export default function ResumeDropdown({
  label = "Resume",
  align = "left",
}: ResumeDropdownProps) {
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  const resumes = [
    {
      name: "SDE Resume",
      filename: "SDE_Resume.pdf",
      icon: Terminal,
      description: "Software Engineering & Full Stack",
      path: "/SDE_Resume.pdf",
      colorClass: "text-cyber-purple",
      glowClass: "group-hover/item:shadow-[0_0_10px_rgba(139,92,246,0.5)]",
    },
    {
      name: "Data Analyst Resume",
      filename: "Data_Resume.pdf",
      icon: Database,
      description: "Data Analysis & ML Pipelines",
      path: "/Data_Resume.pdf",
      colorClass: "text-cyber-pink",
      glowClass: "group-hover/item:shadow-[0_0_10px_rgba(236,72,153,0.5)]",
    },
  ];

  const alignmentClass =
    align === "right"
      ? "right-0"
      : align === "center"
      ? "left-1/2 -translate-x-1/2"
      : "left-0";

  return (
    <div ref={dropdownRef} className="relative inline-block text-left z-20">
      <MagneticButton>
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="px-6 py-3 rounded-full font-display font-bold text-sm bg-slate-900 border border-slate-800 text-slate-200 flex items-center gap-2 cursor-pointer hover:bg-slate-800 hover:border-slate-700 transition-colors duration-300 select-none"
        >
          <span>{label}</span>
          <Download className="w-4 h-4 text-slate-400" />
          <motion.div
            animate={{ rotate: isOpen ? 180 : 0 }}
            transition={{ duration: 0.2 }}
          >
            <ChevronDown className="w-3.5 h-3.5 text-slate-400" />
          </motion.div>
        </button>
      </MagneticButton>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 10, scale: 0.95 }}
            animate={{ opacity: 1, y: 5, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.95 }}
            transition={{ duration: 0.2, ease: "easeOut" }}
            className={`absolute mt-2 w-72 rounded-2xl glass-panel border border-white/10 bg-slate-950/95 backdrop-blur-xl p-2 shadow-[0_15px_40px_rgba(0,0,0,0.8),_0_0_20px_rgba(139,92,246,0.1)] ${alignmentClass}`}
          >
            <div className="px-3 py-2 border-b border-white/5 mb-1.5">
              <span className="font-mono text-[10px] tracking-widest text-slate-500 uppercase block">
                SELECT RESUME VERSION
              </span>
            </div>

            <div className="flex flex-col gap-1">
              {resumes.map((resume) => {
                const Icon = resume.icon;
                return (
                  <a
                    key={resume.path}
                    href={resume.path}
                    download={resume.filename}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => setIsOpen(false)}
                    className="flex items-center justify-between p-3 rounded-xl hover:bg-white/5 border border-transparent hover:border-white/5 transition-all duration-200 group/item text-left"
                  >
                    <div className="flex items-center gap-3">
                      <div className={`p-2.5 rounded-lg bg-slate-900 border border-slate-800 transition-all duration-200 group-hover/item:border-white/10 ${resume.colorClass} ${resume.glowClass}`}>
                        <Icon className="w-4.5 h-4.5" />
                      </div>
                      <div>
                        <div className="font-display font-bold text-xs text-slate-200 group-hover/item:text-white transition-colors">
                          {resume.name}
                        </div>
                        <div className="font-mono text-[9px] text-slate-500 mt-0.5">
                          {resume.description}
                        </div>
                      </div>
                    </div>
                    <Download className="w-3.5 h-3.5 text-slate-600 group-hover/item:text-slate-300 transition-colors ml-2 flex-shrink-0" />
                  </a>
                );
              })}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
