"use client";

import { useState } from "react";
import Image from "next/image";
import { ArrowUpRight, Github } from "lucide-react";
import Reveal from "@/components/ui/Reveal";
import SpotlightCard from "@/components/ui/SpotlightCard";

type Category = "all" | "fullstack" | "data";

interface Project {
  title: string;
  description: string;
  image: string;
  category: "fullstack" | "data";
  live?: boolean;
  stack: string;
  githubUrl: string;
  demoUrl?: string;
}

const projects: Project[] = [
  {
    title: "CampusResolve",
    description:
      "MERN platform with RBAC for Students, Officers, and Admins, tracking IDs, a 7-stage status workflow, comment threads, Zod validation, and automated API tests.",
    image: "/projects/campusresolve.png",
    category: "fullstack",
    live: true,
    stack: "React 19 · Vite · Node.js · Express · MongoDB · JWT",
    githubUrl: "https://github.com/ashycoding/studentGreviencemse2",
    demoUrl: "https://student-greviencemse2.vercel.app",
  },
  {
    title: "ExpenseFlow",
    description:
      "Java 21 & Spring Boot 3.5 app with BigDecimal accounting, monthly category budgets, Chart.js analytics, formula-safe CSV export, dark mode, and Docker deployment.",
    image: "/projects/expenseflow.png",
    category: "fullstack",
    live: true,
    stack: "Java 21 · Spring Boot 3.5 · Thymeleaf · SQL · Chart.js · Docker",
    githubUrl: "https://github.com/ashycoding/Expense-Tracker-Spring-Boot-",
    demoUrl: "https://expenseflow-tracker.onrender.com",
  },
  {
    title: "TradeX",
    description:
      "MERN trading simulator with ₹100,000 virtual cash, weighted average cost P/L, 30-day OHLC candlesticks, trade history, AI trend signals, and streamed PDF reports.",
    image: "/projects/tradex.png",
    category: "fullstack",
    live: true,
    stack: "React · Express 5 · MongoDB · Chart.js · PDFKit · JWT",
    githubUrl: "https://github.com/ashycoding/smartbridge-stock-app",
    demoUrl: "https://smartbridge-stock-app.vercel.app",
  },
  {
    title: "E-Commerce Customer Behavior Analytics",
    description:
      "Analytics pipeline mapping shopping logs and clustering buyer cohorts to surface retention patterns and conversion drivers.",
    image: "/projects/ecommerce_analytics.png",
    category: "data",
    stack: "Python · Pandas · Scikit-Learn · Tableau · EDA",
    githubUrl: "https://github.com/ashycoding/ecommerce-customer-analytics",
  },
  {
    title: "Hybrid Movie Recommendation System",
    description:
      "Recommendation engine combining collaborative and content-based filtering served through a Flask API and React interface.",
    image: "/projects/movie_recommender.png",
    category: "data",
    stack: "Python · Flask · MongoDB · React · ML",
    githubUrl: "https://github.com/ashycoding/movie-recommendation-system",
  },
  {
    title: "Stock Market Analysis Dashboard",
    description:
      "Streamlit dashboard tracking historical equity prices, moving averages, and volatility bands with interactive Plotly charts.",
    image: "/projects/stock_dashboard.png",
    category: "data",
    stack: "Python · Streamlit · Pandas · YFinance · Plotly",
    githubUrl: "https://github.com/ashycoding/real-time-stock-analysis-dashboard",
  },
];

const tabs: { id: Category; label: string }[] = [
  { id: "all", label: "All" },
  { id: "fullstack", label: "Full-Stack" },
  { id: "data", label: "Data & ML" },
];

export default function Projects() {
  const [filter, setFilter] = useState<Category>("all");

  const visible =
    filter === "all" ? projects : projects.filter((p) => p.category === filter);

  return (
    <section id="projects" className="max-w-5xl mx-auto px-6 py-20 border-t border-zinc-800/70">
      <Reveal>
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-10">
          <div>
            <h2 className="text-2xl font-medium tracking-[-0.02em] text-white">
              Projects
            </h2>
            <p className="mt-1.5 text-sm text-zinc-400">
              Selected full-stack deployments and data analytics builds.
            </p>
          </div>

          <div className="flex items-center gap-5">
            {tabs.map((tab) => {
              const active = filter === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setFilter(tab.id)}
                  className={`text-sm pb-1 transition-all duration-200 cursor-pointer border-b ${
                    active
                      ? "text-white border-white font-medium"
                      : "text-zinc-500 border-transparent hover:text-zinc-300"
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>
      </Reveal>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {visible.map((project, idx) => (
          <Reveal key={project.title} delay={(idx % 3) * 70} className="h-full">
            <SpotlightCard className="group h-full">
              <div className="relative aspect-[16/10] w-full overflow-hidden rounded-lg bg-zinc-900 border border-white/[0.06]">
                <Image
                  src={project.image}
                  alt={`${project.title} preview`}
                  fill
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                  className="object-cover object-top transition-transform duration-500 ease-out group-hover:scale-[1.04]"
                />
              </div>

              <div className="pt-4 flex-1 flex flex-col">
                <div className="flex items-center justify-between gap-2">
                  <h3 className="text-base font-medium text-white tracking-tight">
                    {project.title}
                  </h3>
                  {project.live && (
                    <span className="inline-flex items-center gap-1.5 text-xs text-emerald-400 shrink-0">
                      <span className="relative flex h-1.5 w-1.5">
                        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-60" />
                        <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-emerald-400" />
                      </span>
                      Live
                    </span>
                  )}
                </div>

                <p className="mt-2 text-sm text-zinc-400 leading-relaxed">
                  {project.description}
                </p>

                <p className="mt-3 text-xs font-mono text-zinc-500">
                  {project.stack}
                </p>

                <div className="mt-auto pt-4 flex items-center gap-5 text-sm border-t border-white/[0.05]">
                  {project.demoUrl && (
                    <a
                      href={project.demoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group/link inline-flex items-center gap-1 text-white hover:text-zinc-300 transition-colors font-medium"
                    >
                      Live demo
                      <ArrowUpRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5" />
                    </a>
                  )}
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-zinc-400 hover:text-white transition-colors"
                  >
                    <Github className="w-3.5 h-3.5" />
                    Code
                  </a>
                </div>
              </div>
            </SpotlightCard>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
