"use client";

import { useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowUpRight, Github } from "lucide-react";

type Category = "all" | "fullstack" | "data";

interface Project {
  title: string;
  tagline: string;
  description: string;
  image: string;
  category: "fullstack" | "data";
  live?: boolean;
  tags: string[];
  githubUrl: string;
  demoUrl?: string;
}

const projects: Project[] = [
  {
    title: "CampusResolve",
    tagline: "University Grievance Management Platform",
    description:
      "Production MERN application with role-based access for Students, Department Officers, and Admins. Includes unique tracking IDs, a validated 7-stage status workflow, comment threads, department routing, Zod validation, Helmet/CORS/rate-limit hardening, and automated API tests.",
    image: "/projects/campusresolve.png",
    category: "fullstack",
    live: true,
    tags: ["React 19", "Vite", "Node.js", "Express", "MongoDB", "JWT", "RBAC"],
    githubUrl: "https://github.com/ashycoding/studentGreviencemse2",
    demoUrl: "https://student-greviencemse2.vercel.app",
  },
  {
    title: "ExpenseFlow",
    tagline: "Personal Expense & Budget Tracker",
    description:
      "Java 21 and Spring Boot 3.5 web app featuring BigDecimal precision accounting, monthly category budgets with live alerts, payment method tracking, Chart.js analytics, filtered formula-safe CSV export, persistent dark mode, JUnit 5/MockMvc tests, and multi-stage Docker deployment.",
    image: "/projects/expenseflow.png",
    category: "fullstack",
    live: true,
    tags: ["Java 21", "Spring Boot 3.5", "Thymeleaf", "SQL / H2", "Chart.js", "Docker"],
    githubUrl: "https://github.com/ashycoding/Expense-Tracker-Spring-Boot-",
    demoUrl: "https://expenseflow-tracker.onrender.com",
  },
  {
    title: "TradeX",
    tagline: "Paper Stock Trading & Portfolio Analytics",
    description:
      "Full-stack MERN trading simulator with ₹100,000 virtual cash, weighted average cost P/L tracking, interactive 30-day OHLC candlestick charts, trade history audit ledger, rule-based AI trend signals, a 1–90 day strategy simulator, and streamed PDF portfolio reports.",
    image: "/projects/tradex.png",
    category: "fullstack",
    live: true,
    tags: ["React", "Express 5", "MongoDB", "Chart.js", "PDFKit", "JWT"],
    githubUrl: "https://github.com/ashycoding/smartbridge-stock-app",
    demoUrl: "https://smartbridge-stock-app.vercel.app",
  },
  {
    title: "E-Commerce Customer Behavior Analytics",
    tagline: "Cohort Segmentation & Conversion Pipeline",
    description:
      "Analytics pipeline mapping customer shopping logs and clustering buyer cohorts using statistical modeling to highlight retention patterns and conversion drivers.",
    image: "/projects/ecommerce_analytics.png",
    category: "data",
    tags: ["Python", "Pandas", "Scikit-Learn", "Tableau", "EDA"],
    githubUrl: "https://github.com/ashycoding/ecommerce-customer-analytics",
  },
  {
    title: "Hybrid Movie Recommendation System",
    tagline: "Collaborative & Content-Based Filtering",
    description:
      "Recommendation engine combining collaborative and content-based filtering to serve personalized film suggestions through a Flask API and React interface.",
    image: "/projects/movie_recommender.png",
    category: "data",
    tags: ["Python", "Flask", "MongoDB", "React", "ML"],
    githubUrl: "https://github.com/ashycoding/movie-recommendation-system",
  },
  {
    title: "Stock Market Analysis Dashboard",
    tagline: "Interactive Equity Telemetry",
    description:
      "Streamlit financial intelligence dashboard tracking historical equity prices, moving averages, and volatility bands with interactive Plotly visualizations.",
    image: "/projects/stock_dashboard.png",
    category: "data",
    tags: ["Python", "Streamlit", "Pandas", "YFinance", "Plotly"],
    githubUrl: "https://github.com/ashycoding/real-time-stock-analysis-dashboard",
  },
];

const tabs: { id: Category; label: string }[] = [
  { id: "all", label: "All Projects (6)" },
  { id: "fullstack", label: "Live Full-Stack (3)" },
  { id: "data", label: "Data & ML (3)" },
];

export default function Projects() {
  const [filter, setFilter] = useState<Category>("all");

  const visible =
    filter === "all" ? projects : projects.filter((p) => p.category === filter);

  return (
    <section id="projects" className="max-w-6xl mx-auto px-6 py-20 sm:py-24 border-t border-white/[0.06]">
      <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-6 mb-12">
        <div>
          <p className="font-mono text-xs uppercase tracking-[0.16em] text-zinc-500 mb-2">
            Selected Work
          </p>
          <h2 className="text-3xl sm:text-4xl font-semibold tracking-[-0.02em] text-white">
            Projects
          </h2>
          <p className="mt-3 text-sm sm:text-base text-zinc-400 max-w-xl">
            Three deployed full-stack applications built for production, alongside data
            analytics and machine learning builds.
          </p>
        </div>

        <div className="inline-flex p-1 rounded-xl bg-white/[0.03] border border-white/[0.08] self-start">
          {tabs.map((tab) => {
            const active = filter === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setFilter(tab.id)}
                className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors cursor-pointer whitespace-nowrap ${
                  active
                    ? "bg-white text-[#09090b]"
                    : "text-zinc-400 hover:text-white"
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {visible.map((project, idx) => (
          <motion.article
            key={project.title}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.4, delay: (idx % 3) * 0.06 }}
            className="group flex flex-col rounded-2xl border border-white/[0.08] bg-[#111114] overflow-hidden hover:border-white/20 transition-colors"
          >
            <div className="relative aspect-[16/10] w-full overflow-hidden bg-zinc-950 border-b border-white/[0.06]">
              <Image
                src={project.image}
                alt={`${project.title} preview`}
                fill
                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                className="object-cover object-top group-hover:scale-[1.03] transition-transform duration-500 ease-out"
              />
            </div>

            <div className="p-5 flex-1 flex flex-col">
              <div>
                <div className="flex items-center justify-between gap-2">
                  <h3 className="text-lg font-semibold text-white tracking-tight">
                    {project.title}
                  </h3>
                  {project.live && (
                    <span className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full bg-emerald-500/10 border border-emerald-500/25 text-[11px] font-medium text-emerald-400 shrink-0">
                      <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                      Live
                    </span>
                  )}
                </div>
                <p className="text-xs font-mono text-zinc-400 mt-0.5">{project.tagline}</p>
                <p className="text-sm text-zinc-400 mt-3 leading-relaxed">
                  {project.description}
                </p>
              </div>

              <div className="mt-auto pt-5">
                <div className="flex flex-wrap gap-1.5 mb-5">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-2 py-0.5 rounded-md text-[11px] font-mono bg-white/[0.04] border border-white/[0.06] text-zinc-300"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <div className="flex items-center gap-2 pt-4 border-t border-white/[0.06]">
                  {project.demoUrl && (
                    <a
                      href={project.demoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex-1 inline-flex items-center justify-center gap-1.5 py-2 px-3 rounded-lg bg-white text-[#09090b] text-xs font-semibold hover:bg-zinc-200 transition-colors"
                    >
                      Live Demo
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </a>
                  )}
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`inline-flex items-center justify-center gap-1.5 py-2 px-3 rounded-lg border border-white/12 text-zinc-200 text-xs font-medium hover:bg-white/[0.06] hover:text-white transition-colors ${
                      project.demoUrl ? "" : "flex-1"
                    }`}
                  >
                    <Github className="w-3.5 h-3.5" />
                    Source
                  </a>
                </div>
              </div>
            </div>
          </motion.article>
        ))}
      </div>
    </section>
  );
}
