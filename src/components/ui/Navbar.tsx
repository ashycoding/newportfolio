"use client";

import { useEffect, useRef, useState } from "react";
import { ChevronDown, Download, Menu, X } from "lucide-react";

const navItems = [
  { label: "Projects", href: "#projects" },
  { label: "About", href: "#about" },
  { label: "Experience", href: "#experience" },
  { label: "Certifications", href: "#certifications" },
  { label: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [resumeOpen, setResumeOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const onClickOutside = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setResumeOpen(false);
      }
    };
    document.addEventListener("mousedown", onClickOutside);
    return () => document.removeEventListener("mousedown", onClickOutside);
  }, []);

  return (
    <header
      className={`sticky top-0 z-40 w-full transition-colors duration-300 ${
        scrolled
          ? "bg-[#09090b]/80 backdrop-blur-xl border-b border-white/[0.06]"
          : "bg-transparent border-b border-transparent"
      }`}
    >
      <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
        <a
          href="#top"
          className="flex items-center gap-2.5 text-sm font-semibold tracking-tight text-white hover:text-zinc-200 transition-colors"
        >
          <span className="inline-flex h-7 w-7 items-center justify-center rounded-lg bg-white text-[#09090b] font-mono text-xs font-bold">
            AG
          </span>
          <span>Ashok Gangwar</span>
        </a>

        <nav className="hidden md:flex items-center gap-1">
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="px-3.5 py-2 text-sm text-zinc-400 hover:text-white rounded-lg hover:bg-white/[0.04] transition-colors"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="hidden md:flex items-center gap-2">
          <div ref={dropdownRef} className="relative">
            <button
              type="button"
              onClick={() => setResumeOpen((v) => !v)}
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-white text-[#09090b] text-sm font-medium hover:bg-zinc-200 transition-colors cursor-pointer"
            >
              <Download className="w-3.5 h-3.5" />
              Resume
              <ChevronDown
                className={`w-3.5 h-3.5 transition-transform ${resumeOpen ? "rotate-180" : ""}`}
              />
            </button>

            {resumeOpen && (
              <div className="absolute right-0 mt-2 w-60 rounded-xl bg-[#111114] border border-white/10 p-1.5 shadow-2xl">
                <a
                  href="/Ashok_Gangwar_SDE_Resume.pdf"
                  download="Ashok_Gangwar_SDE_Resume.pdf"
                  onClick={() => setResumeOpen(false)}
                  className="flex flex-col px-3 py-2.5 rounded-lg hover:bg-white/[0.06] transition-colors"
                >
                  <span className="text-sm font-medium text-white">SDE Resume</span>
                  <span className="text-xs text-zinc-400">Full-Stack &amp; Backend (PDF)</span>
                </a>
                <a
                  href="/Ashok_Gangwar_Data_Resume.pdf"
                  download="Ashok_Gangwar_Data_Resume.pdf"
                  onClick={() => setResumeOpen(false)}
                  className="flex flex-col px-3 py-2.5 rounded-lg hover:bg-white/[0.06] transition-colors"
                >
                  <span className="text-sm font-medium text-white">Data Analyst Resume</span>
                  <span className="text-xs text-zinc-400">Analytics &amp; ML Pipelines (PDF)</span>
                </a>
              </div>
            )}
          </div>
        </div>

        <button
          type="button"
          aria-label={mobileOpen ? "Close menu" : "Open menu"}
          onClick={() => setMobileOpen((v) => !v)}
          className="md:hidden inline-flex items-center justify-center h-9 w-9 rounded-lg border border-white/10 text-zinc-300 hover:text-white hover:bg-white/[0.05]"
        >
          {mobileOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
        </button>
      </div>

      {mobileOpen && (
        <div className="md:hidden border-b border-white/[0.08] bg-[#09090b]/95 backdrop-blur-xl px-6 pb-5 pt-2 flex flex-col gap-1">
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={() => setMobileOpen(false)}
              className="py-2.5 text-sm text-zinc-300 hover:text-white border-b border-white/[0.04]"
            >
              {item.label}
            </a>
          ))}
          <div className="grid grid-cols-2 gap-2.5 pt-4">
            <a
              href="/Ashok_Gangwar_SDE_Resume.pdf"
              download="Ashok_Gangwar_SDE_Resume.pdf"
              className="inline-flex items-center justify-center gap-1.5 py-2.5 rounded-lg bg-white text-[#09090b] text-xs font-semibold"
            >
              <Download className="w-3.5 h-3.5" />
              SDE Resume
            </a>
            <a
              href="/Ashok_Gangwar_Data_Resume.pdf"
              download="Ashok_Gangwar_Data_Resume.pdf"
              className="inline-flex items-center justify-center gap-1.5 py-2.5 rounded-lg border border-white/15 text-zinc-100 text-xs font-semibold"
            >
              <Download className="w-3.5 h-3.5" />
              Data Resume
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
