"use client";

import { motion } from "framer-motion";
import { Award, Cloud, Code2, GraduationCap } from "lucide-react";

const stats = [
  { label: "CGPA (AI & ML)", value: "8.3" },
  { label: "LeetCode Solved", value: "350+" },
  { label: "AWS Certified", value: "2×" },
  { label: "Live Deployments", value: "3" },
];

const skillGroups = [
  { label: "Languages", items: ["Java", "Python", "JavaScript", "SQL"] },
  { label: "Full-Stack", items: ["React", "Next.js", "Spring Boot", "Node.js", "Express", "Tailwind CSS"] },
  { label: "Databases", items: ["MongoDB", "MySQL", "Firebase", "H2"] },
  { label: "Data & ML", items: ["Pandas", "NumPy", "Scikit-Learn", "Power BI", "Tableau", "EDA"] },
  { label: "Cloud & Tools", items: ["AWS", "Docker", "Git", "GitHub", "Postman"] },
];

export default function About() {
  return (
    <section id="about" className="max-w-6xl mx-auto px-6 py-20 sm:py-24 border-t border-white/[0.06]">
      <div className="mb-12">
        <p className="font-mono text-xs uppercase tracking-[0.16em] text-zinc-500 mb-2">
          About
        </p>
        <h2 className="text-3xl sm:text-4xl font-semibold tracking-[-0.02em] text-white">
          Engineering &amp; Analytics
        </h2>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        {/* Narrative Bento Card */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.4 }}
          className="lg:col-span-7 rounded-2xl border border-white/[0.08] bg-[#111114] p-7 flex flex-col justify-between gap-6"
        >
          <div className="space-y-4">
            <h3 className="text-xl font-semibold text-white tracking-tight">
              From backend APIs to cloud data pipelines.
            </h3>
            <p className="text-sm sm:text-base text-zinc-400 leading-relaxed">
              I focus on shipping clean, maintainable software in Java (Spring Boot) and
              JavaScript (MERN), paired with analytical thinking from AI &amp; ML coursework.
              Whether hardening REST APIs with RBAC and automated tests or building dashboards
              with Power BI and Chart.js, I care about systems that work cleanly in production.
            </p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-5 border-t border-white/[0.06]">
            {stats.map((s) => (
              <div key={s.label}>
                <p className="text-2xl font-semibold text-white tracking-tight">{s.value}</p>
                <p className="text-xs text-zinc-500 mt-0.5">{s.label}</p>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Education & Highlights Card */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.4, delay: 0.05 }}
          className="lg:col-span-5 rounded-2xl border border-white/[0.08] bg-[#111114] p-7 flex flex-col gap-5"
        >
          <div className="flex items-start gap-3.5">
            <div className="h-9 w-9 rounded-lg bg-white/[0.04] border border-white/[0.08] flex items-center justify-center shrink-0">
              <GraduationCap className="w-4 h-4 text-indigo-400" />
            </div>
            <div>
              <p className="text-sm font-medium text-white">B.Tech, AI &amp; Machine Learning</p>
              <p className="text-xs text-zinc-400 mt-0.5">KIET Group of Institutions · Ghaziabad</p>
              <p className="text-xs font-mono text-zinc-500 mt-1">8.3 CGPA · 2024–Present</p>
            </div>
          </div>

          <div className="flex items-start gap-3.5 pt-4 border-t border-white/[0.06]">
            <div className="h-9 w-9 rounded-lg bg-white/[0.04] border border-white/[0.08] flex items-center justify-center shrink-0">
              <Cloud className="w-4 h-4 text-emerald-400" />
            </div>
            <div>
              <p className="text-sm font-medium text-white">AWS Certified</p>
              <p className="text-xs text-zinc-400 mt-0.5">
                Data Engineer Associate (2026) &amp; Cloud Practitioner (2025)
              </p>
            </div>
          </div>

          <div className="flex items-start gap-3.5 pt-4 border-t border-white/[0.06]">
            <div className="h-9 w-9 rounded-lg bg-white/[0.04] border border-white/[0.08] flex items-center justify-center shrink-0">
              <Code2 className="w-4 h-4 text-zinc-300" />
            </div>
            <div>
              <p className="text-sm font-medium text-white">Problem Solving</p>
              <p className="text-xs text-zinc-400 mt-0.5">
                350+ problems solved on{" "}
                <a
                  href="https://leetcode.com/u/ashok_codes/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-zinc-200 underline underline-offset-4 hover:text-white"
                >
                  LeetCode
                </a>{" "}
                across DSA, DP, and graphs.
              </p>
            </div>
          </div>

          <div className="flex items-start gap-3.5 pt-4 border-t border-white/[0.06]">
            <div className="h-9 w-9 rounded-lg bg-white/[0.04] border border-white/[0.08] flex items-center justify-center shrink-0">
              <Award className="w-4 h-4 text-amber-400" />
            </div>
            <div>
              <p className="text-sm font-medium text-white">Best Cultural Male Award</p>
              <p className="text-xs text-zinc-400 mt-0.5">
                Campus leadership &amp; communication recognition at KIET.
              </p>
            </div>
          </div>
        </motion.div>

        {/* Core Tech Stack Card */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.4, delay: 0.1 }}
          className="lg:col-span-12 rounded-2xl border border-white/[0.08] bg-[#111114] p-7"
        >
          <p className="font-mono text-xs uppercase tracking-[0.16em] text-zinc-500 mb-5">
            Technical Stack
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6">
            {skillGroups.map((group) => (
              <div key={group.label}>
                <h4 className="text-xs font-semibold text-zinc-200 mb-3">{group.label}</h4>
                <div className="flex flex-wrap gap-1.5">
                  {group.items.map((item) => (
                    <span
                      key={item}
                      className="px-2.5 py-1 rounded-md text-xs bg-white/[0.04] border border-white/[0.06] text-zinc-300"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
