"use client";

import { useState } from "react";
import { Check, Copy } from "lucide-react";
import Reveal from "@/components/ui/Reveal";

const EMAIL = "gangwarashok09@gmail.com";

export default function Contact() {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(EMAIL);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <footer id="contact" className="max-w-5xl mx-auto px-6 pt-20 pb-14 border-t border-zinc-800/70">
      <Reveal>
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-6">
          <div>
            <h2 className="text-2xl font-medium tracking-[-0.02em] text-white">
              Get in touch
            </h2>
            <p className="mt-2 text-sm text-zinc-400">
              Open to Software Engineering and Data Analytics internships.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-5 text-sm">
            <a
              href={`mailto:${EMAIL}`}
              className="nav-link text-white font-medium hover:text-zinc-200 transition-colors"
            >
              {EMAIL}
            </a>
            <button
              type="button"
              onClick={handleCopy}
              className="inline-flex items-center gap-1.5 text-xs font-mono text-zinc-500 hover:text-white transition-colors cursor-pointer"
            >
              {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
              {copied ? "Copied" : "Copy"}
            </button>
          </div>
        </div>
      </Reveal>

      <div className="mt-16 pt-6 border-t border-zinc-900 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-zinc-500">
        <span>© {new Date().getFullYear()} Ashok Gangwar</span>
        <div className="flex items-center gap-6">
          <a
            href="https://github.com/ashycoding"
            target="_blank"
            rel="noopener noreferrer"
            className="nav-link hover:text-white transition-colors"
          >
            GitHub
          </a>
          <a
            href="https://www.linkedin.com/in/gangwarashok/"
            target="_blank"
            rel="noopener noreferrer"
            className="nav-link hover:text-white transition-colors"
          >
            LinkedIn
          </a>
          <a
            href="https://leetcode.com/u/ashok_codes/"
            target="_blank"
            rel="noopener noreferrer"
            className="nav-link hover:text-white transition-colors"
          >
            LeetCode
          </a>
        </div>
      </div>
    </footer>
  );
}
