"use client";

import { useState } from "react";
import { Check, Code2, Copy, Download, Github, Linkedin, Mail } from "lucide-react";

const EMAIL = "gangwarashok09@gmail.com";

export default function Contact() {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(EMAIL);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <footer id="contact" className="border-t border-white/[0.06] bg-[#0c0c0f]">
      <div className="max-w-6xl mx-auto px-6 py-20 sm:py-24">
        <div className="max-w-2xl">
          <p className="font-mono text-xs uppercase tracking-[0.16em] text-zinc-500 mb-3">
            Contact
          </p>
          <h2 className="text-3xl sm:text-5xl font-semibold tracking-[-0.03em] text-white">
            Let&apos;s build something solid.
          </h2>
          <p className="mt-4 text-sm sm:text-base text-zinc-400 leading-relaxed">
            Currently seeking Software Engineering and Data Analytics internship opportunities.
            Reach out directly by email or connect on LinkedIn.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <a
              href={`mailto:${EMAIL}`}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-white text-[#09090b] text-sm font-semibold hover:bg-zinc-200 transition-colors"
            >
              <Mail className="w-4 h-4" />
              Send Email
            </a>

            <button
              type="button"
              onClick={handleCopy}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg border border-white/12 bg-white/[0.03] text-zinc-200 text-sm font-mono hover:bg-white/[0.07] transition-colors cursor-pointer"
            >
              {copied ? (
                <Check className="w-4 h-4 text-emerald-400" />
              ) : (
                <Copy className="w-4 h-4 text-zinc-400" />
              )}
              {copied ? "Copied email" : EMAIL}
            </button>

            <a
              href="/Ashok_Gangwar_SDE_Resume.pdf"
              download="Ashok_Gangwar_SDE_Resume.pdf"
              className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-lg border border-white/[0.08] text-zinc-300 text-sm hover:text-white hover:bg-white/[0.05] transition-colors"
            >
              <Download className="w-3.5 h-3.5" />
              SDE
            </a>
            <a
              href="/Ashok_Gangwar_Data_Resume.pdf"
              download="Ashok_Gangwar_Data_Resume.pdf"
              className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-lg border border-white/[0.08] text-zinc-300 text-sm hover:text-white hover:bg-white/[0.05] transition-colors"
            >
              <Download className="w-3.5 h-3.5" />
              Data
            </a>
          </div>
        </div>

        <div className="mt-16 pt-8 border-t border-white/[0.06] flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-zinc-500">
          <span>© {new Date().getFullYear()} Ashok Gangwar</span>
          <div className="flex items-center gap-5">
            <a
              href="https://github.com/ashycoding"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 hover:text-white transition-colors"
            >
              <Github className="w-3.5 h-3.5" />
              GitHub
            </a>
            <a
              href="https://www.linkedin.com/in/gangwarashok/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 hover:text-white transition-colors"
            >
              <Linkedin className="w-3.5 h-3.5" />
              LinkedIn
            </a>
            <a
              href="https://leetcode.com/u/ashok_codes/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 hover:text-white transition-colors"
            >
              <Code2 className="w-3.5 h-3.5" />
              LeetCode
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
