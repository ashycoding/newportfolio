"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowDownRight, Code2, Download, Github, Linkedin, Mail, MapPin } from "lucide-react";

const socials = [
  { label: "GitHub", href: "https://github.com/ashycoding", icon: Github },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/gangwarashok/", icon: Linkedin },
  { label: "LeetCode", href: "https://leetcode.com/u/ashok_codes/", icon: Code2 },
  { label: "Email", href: "mailto:gangwarashok09@gmail.com", icon: Mail },
];

export default function Hero() {
  return (
    <section id="top" className="max-w-6xl mx-auto px-6 pt-16 pb-20 sm:pt-24 sm:pb-28">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
        <motion.div
          initial={{ opacity: 1, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35, ease: "easeOut" }}
          className="lg:col-span-8 flex flex-col items-start"
        >
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs font-medium mb-6">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse" />
            Open to Software Engineering &amp; Data Internships
          </div>

          <h1 className="text-4xl sm:text-6xl font-semibold tracking-[-0.03em] leading-[1.08] text-white">
            Full-Stack Engineer &amp; Data Analyst building{" "}
            <span className="text-zinc-400">reliable web systems.</span>
          </h1>

          <p className="mt-6 text-base sm:text-lg text-zinc-400 max-w-2xl leading-relaxed">
            I&apos;m Ashok Gangwar, a B.Tech AI &amp; ML student at KIET Group of Institutions
            (8.3 CGPA). I ship end-to-end products across MERN and Spring Boot, backed by
            AWS Data Engineer Associate credentials and 350+ solved LeetCode problems.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <a
              href="#projects"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-white text-[#09090b] text-sm font-semibold hover:bg-zinc-200 transition-colors"
            >
              View Live Projects
              <ArrowDownRight className="w-4 h-4" />
            </a>
            <a
              href="/Ashok_Gangwar_SDE_Resume.pdf"
              download="Ashok_Gangwar_SDE_Resume.pdf"
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg border border-white/12 bg-white/[0.03] text-zinc-200 text-sm font-medium hover:bg-white/[0.07] hover:text-white transition-colors"
            >
              <Download className="w-4 h-4 text-zinc-400" />
              SDE Resume
            </a>
            <a
              href="/Ashok_Gangwar_Data_Resume.pdf"
              download="Ashok_Gangwar_Data_Resume.pdf"
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg border border-white/12 bg-white/[0.03] text-zinc-200 text-sm font-medium hover:bg-white/[0.07] hover:text-white transition-colors"
            >
              <Download className="w-4 h-4 text-zinc-400" />
              Data Resume
            </a>
          </div>

          <div className="mt-8 flex items-center gap-2">
            {socials.map(({ label, href, icon: Icon }) => (
              <a
                key={label}
                href={href}
                target={href.startsWith("mailto:") ? undefined : "_blank"}
                rel={href.startsWith("mailto:") ? undefined : "noopener noreferrer"}
                aria-label={label}
                title={label}
                className="inline-flex items-center justify-center h-9 w-9 rounded-lg border border-white/[0.08] bg-white/[0.02] text-zinc-400 hover:text-white hover:border-white/20 hover:bg-white/[0.06] transition-colors"
              >
                <Icon className="w-4 h-4" />
              </a>
            ))}
            <span className="ml-3 inline-flex items-center gap-1.5 text-xs text-zinc-500 font-mono">
              <MapPin className="w-3.5 h-3.5" />
              Ghaziabad, India
            </span>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 1, scale: 0.98 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.35, ease: "easeOut" }}
          className="lg:col-span-4 flex justify-start lg:justify-end"
        >
          <div className="relative w-64 sm:w-72 aspect-[4/5] rounded-2xl overflow-hidden border border-white/10 bg-[#111114] shadow-2xl">
            <Image
              src="/assets/IMG_2144.JPG"
              alt="Ashok Gangwar"
              fill
              priority
              sizes="(max-width: 640px) 256px, 288px"
              className="object-cover object-top"
            />
            <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#09090b]/90 via-[#09090b]/40 to-transparent p-4">
              <p className="text-sm font-medium text-white">Ashok Gangwar</p>
              <p className="text-xs text-zinc-300 font-mono">B.Tech AI &amp; ML · 2024–2028</p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
