"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Terminal, Menu, X } from "lucide-react";
import MagneticButton from "./MagneticButton";

interface NavItem {
  label: string;
  id: string;
}

export default function Navbar() {
  const [activeSection, setActiveSection] = useState("hero");
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navItems: NavItem[] = [
    { label: "Home", id: "hero" },
    { label: "About", id: "about" },
    { label: "Paths", id: "career-paths" },
    { label: "Timeline", id: "timeline" },
    { label: "Skills", id: "tech-universe" },
    { label: "Projects", id: "projects" },
    { label: "Credentials", id: "certifications" },
    { label: "Contact", id: "contact" }
  ];

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }

      // Track active section
      const scrollPosition = window.scrollY + 250;
      for (const item of navItems) {
        const el = document.getElementById(item.id);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(item.id);
            break;
          }
        }
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleScrollTo = (id: string) => {
    setMobileMenuOpen(false);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-40 transition-all duration-500 w-full px-6 sm:px-12 flex justify-center py-4 ${
          scrolled ? "pt-4" : "pt-6"
        }`}
      >
        <div
          className={`w-full max-w-7xl h-14 sm:h-16 rounded-full flex items-center justify-between px-6 sm:px-8 border transition-all duration-500 ${
            scrolled
              ? "glass-panel border-white/5 shadow-[0_4px_30px_rgba(0,0,0,0.5)]"
              : "border-transparent bg-transparent"
          }`}
        >
          {/* Logo Brand */}
          <div
            onClick={() => handleScrollTo("hero")}
            className="flex items-center gap-2 cursor-pointer font-mono font-bold text-sm tracking-tight text-white hover:text-cyber-purple transition-colors"
          >
            <Terminal className="w-4.5 h-4.5 text-cyber-purple animate-pulse" />
            <span className="hidden sm:inline">ASHOK_G</span>
            <span className="sm:hidden">AG</span>
          </div>

          {/* Desktop Navigation Link Map */}
          <nav className="hidden md:flex items-center gap-1.5">
            {navItems.map((item) => {
              const isActive = item.id === activeSection;
              return (
                <MagneticButton key={item.id}>
                  <button
                    onClick={() => handleScrollTo(item.id)}
                    className={`relative px-4 py-2 rounded-full font-display font-bold text-xs cursor-pointer select-none transition-colors duration-300 ${
                      isActive ? "text-white" : "text-slate-400 hover:text-slate-200"
                    }`}
                  >
                    {isActive && (
                      <motion.div
                        layoutId="nav-glow-indicator"
                        className="absolute inset-0 bg-white/5 border border-white/10 rounded-full z-0"
                        transition={{ type: "spring", stiffness: 380, damping: 30 }}
                      />
                    )}
                    <span className="relative z-10">{item.label}</span>
                  </button>
                </MagneticButton>
              );
            })}
          </nav>

          {/* Socials / Action Header Button */}
          <div className="hidden md:block">
            <MagneticButton>
              <button
                onClick={() => handleScrollTo("contact")}
                className="px-4 py-2 h-9 rounded-full text-xs font-mono font-semibold bg-cyber-purple/10 border border-cyber-purple/40 text-cyber-purple hover:bg-cyber-purple/20 transition-all duration-300 shadow-[0_0_10px_rgba(139,92,246,0.15)]"
              >
                CONNECT_
              </button>
            </MagneticButton>
          </div>

          {/* Mobile Menu Toggle Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden w-10 h-10 rounded-full bg-white/5 border border-white/5 flex items-center justify-center text-slate-400 hover:text-white"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </header>

      {/* Mobile Screen Overlay Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-x-0 top-20 z-30 mx-6 p-6 rounded-2xl glass-panel border border-white/5 md:hidden flex flex-col gap-4 shadow-[0_8px_30px_rgba(0,0,0,0.8)]"
          >
            {navItems.map((item) => {
              const isActive = item.id === activeSection;
              return (
                <button
                  key={item.id}
                  onClick={() => handleScrollTo(item.id)}
                  className={`w-full py-2 text-left font-display font-bold text-sm transition-colors border-b border-white/5 pb-2 ${
                    isActive ? "text-cyber-purple" : "text-slate-400 hover:text-slate-200"
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
            <button
              onClick={() => handleScrollTo("contact")}
              className="w-full mt-2 py-3 rounded-xl bg-gradient-to-r from-cyber-purple to-cyber-pink font-display font-bold text-xs text-white text-center shadow-[0_0_15px_rgba(139,92,246,0.2)]"
            >
              Connect Me
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
