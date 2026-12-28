"use client";

import { motion } from "framer-motion";

const entries = [
  {
    period: "2026",
    title: "AWS Certified Data Engineer Associate",
    org: "Amazon Web Services",
    points: [
      "Validated expertise in data ingestion pipelines, serverless analytics, and lakehouse storage (S3, Glue, Athena, Redshift, Kinesis).",
    ],
  },
  {
    period: "2025",
    title: "Java Developer Intern",
    org: "Codec Technologies",
    points: [
      "Built REST backend services using Java, Spring Boot, MySQL, and Hibernate ORM.",
      "Refactored query and execution paths, improving API latency by over 15%.",
    ],
  },
  {
    period: "2025",
    title: "Data Analytics & Visualization Virtual Experiences",
    org: "Deloitte · Tata Group (Forage)",
    points: [
      "Delivered executive-ready analytics summaries and Power BI dashboards exploring regional and segment KPI variances.",
    ],
  },
  {
    period: "2024 — Present",
    title: "B.Tech in Artificial Intelligence & Machine Learning",
    org: "KIET Group of Institutions, Ghaziabad",
    points: [
      "8.3 CGPA with core focus on Data Structures, DBMS, Operating Systems, and Machine Learning.",
    ],
  },
];

export default function ExperienceTimeline() {
  return (
    <section id="experience" className="max-w-6xl mx-auto px-6 py-20 sm:py-24 border-t border-white/[0.06]">
      <div className="mb-12">
        <p className="font-mono text-xs uppercase tracking-[0.16em] text-zinc-500 mb-2">
          Journey
        </p>
        <h2 className="text-3xl sm:text-4xl font-semibold tracking-[-0.02em] text-white">
          Experience &amp; Milestones
        </h2>
      </div>

      <div className="relative border-l border-white/[0.08] ml-2 sm:ml-4 space-y-10">
        {entries.map((entry, idx) => (
          <motion.div
            key={entry.title}
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.4, delay: idx * 0.05 }}
            className="relative pl-7 sm:pl-9"
          >
            <span className="absolute -left-[5px] top-1.5 h-2.5 w-2.5 rounded-full bg-zinc-700 ring-4 ring-[#09090b]" />
            <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-1">
              <div>
                <h3 className="text-base sm:text-lg font-semibold text-white">
                  {entry.title}
                </h3>
                <p className="text-sm text-zinc-400">{entry.org}</p>
              </div>
              <span className="font-mono text-xs text-zinc-500 shrink-0">{entry.period}</span>
            </div>
            <ul className="mt-3 space-y-1.5 text-sm text-zinc-400 leading-relaxed max-w-2xl">
              {entry.points.map((pt) => (
                <li key={pt}>• {pt}</li>
              ))}
            </ul>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
