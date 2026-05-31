"use client";

import { motion } from "framer-motion";
import { Github, ExternalLink, Activity, Sparkles } from "lucide-react";
import MagneticButton from "../ui/MagneticButton";

interface Project {
  id: number;
  title: string;
  desc: string;
  image: string;
  tags: string[];
  metrics: { name: string; value: string };
  demoUrl: string;
  githubUrl: string;
}

export default function Projects() {
  const projects: Project[] = [
    {
      id: 1,
      title: "E-Commerce Customer Behavior Analytics",
      desc: "A high-performance data analytics pipeline that maps user shopping logs. Clusters buyer cohorts using statistical machine learning to optimize purchase conversion curves.",
      image: "/projects/ecommerce_analytics.png",
      tags: ["Python", "Pandas", "Scikit-Learn", "Tableau", "EDA"],
      metrics: { name: "Conversion Delta", value: "+24.5%" },
      demoUrl: "",
      githubUrl: "https://github.com/ashycoding/ecommerce-customer-analytics"
    },
    {
      id: 2,
      title: "Hybrid Movie Recommendation System",
      desc: "An intelligent recommendation engine utilizing collaborative and content-based filtering. Matches user profiles and indexes suggestions in sub-20ms query times.",
      image: "/projects/movie_recommender.png",
      tags: ["Python", "Collaborative Filtering", "Flask", "MongoDB", "React"],
      metrics: { name: "Model Accuracy", value: "94.2%" },
      demoUrl: "",
      githubUrl: "https://github.com/ashycoding/movie-recommendation-system"
    },
    {
      id: 3,
      title: "Stock Market Analysis Dashboard",
      desc: "A visual financial intelligence terminal. Streams real-time market tickers, calculates moving averages and volatility bands, and forecasts trends.",
      image: "/projects/stock_dashboard.png",
      tags: ["Python", "Pandas", "Streamlit", "YFinance", "Plotly"],
      metrics: { name: "Telemetry Latency", value: "100ms" },
      demoUrl: "",
      githubUrl: "https://github.com/ashycoding/real-time-stock-analysis-dashboard"
    },
    {
      id: 4,
      title: "Smart Complaint Management System",
      desc: "A backend service desk automation application. Categorizes client feedback, routes issues to relevant units, and maps ticket state workflows.",
      image: "/projects/complaint_system.png",
      tags: ["Java", "Spring Boot", "React", "MySQL", "Hibernate"],
      metrics: { name: "Auto-Route Rate", value: "98.7%" },
      demoUrl: "https://smart-complaint-management-system-livid.vercel.app/",
      githubUrl: "https://github.com/ashycoding/real-time-stock-analysis-dashboard"
    },
    {
      id: 5,
      title: "SmartBridge Stock Trading App",
      desc: "A robust stock trading sandbox application. Integrates Spring Security, tracks live prices, simulates balance credits, and logs chronological transaction records.",
      image: "/projects/stock_trading.png",
      tags: ["Java", "Spring Boot", "MySQL", "Thymeleaf", "RDBMS"],
      metrics: { name: "Mock Transactions", value: "50k+" },
      demoUrl: "https://6a0e164483ec71b176ec289a--stocktradingapps.netlify.app/login",
      githubUrl: "https://github.com/ashycoding/smartbridge-stock-app"
    },
    {
      id: 6,
      title: "Expense Tracker Application",
      desc: "A comprehensive personal wealth dashboard. Classifies monthly expenditure thresholds, sets financial goals, and generates budget reports.",
      image: "/projects/expense_tracker.png",
      tags: ["Java", "Spring Boot", "React", "MongoDB", "ChartJS"],
      metrics: { name: "Budget Compliance", value: "92%" },
      demoUrl: "",
      githubUrl: "https://github.com/ashycoding/Expense-Tracker-Application"
    }
  ];

  return (
    <section id="projects" className="relative py-24 sm:py-32 w-full overflow-hidden">
      {/* Background glowing orbs */}
      <div className="absolute top-[10%] left-[-15%] w-[45rem] h-[45rem] rounded-full bg-cyber-purple/5 blur-[150px] pointer-events-none z-0" />
      <div className="absolute bottom-[10%] right-[-10%] w-[35rem] h-[35rem] rounded-full bg-cyber-pink/5 blur-[120px] pointer-events-none z-0" />

      <div className="max-w-7xl mx-auto px-6 sm:px-12 w-full relative z-10">
        
        {/* Section Header */}
        <div className="flex flex-col items-start mb-16">
          <div className="flex items-center gap-2 mb-3">
            <span className="font-mono text-xs uppercase tracking-widest text-cyber-purple font-bold">05 // WORK</span>
            <div className="w-12 h-[1px] bg-cyber-purple/40" />
          </div>
          <h2 className="text-3xl sm:text-5xl font-display font-black text-white tracking-tight">
            Featured Projects.
          </h2>
          <p className="text-sm sm:text-base text-slate-400 mt-4 max-w-xl font-normal leading-relaxed">
            A selection of software systems and data engineering solutions I have designed, engineered, and optimized.
          </p>
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mt-12">
          {projects.map((project, index) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="group relative flex flex-col h-full rounded-2xl border border-white/5 bg-[#080808]/50 backdrop-blur-md overflow-hidden hover:border-cyber-purple/35 hover:shadow-[0_0_30px_rgba(139,92,246,0.06)] transition-all duration-300"
            >
              {/* Image Container (Hover Zoom + Glow Overlay) */}
              <div className="relative w-full aspect-[16/10] overflow-hidden bg-slate-950">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover object-center scale-[1.01] group-hover:scale-105 transition-transform duration-700 ease-out grayscale group-hover:grayscale-0 contrast-[1.05]"
                />
                
                {/* Visual Glass Shine */}
                <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/5 to-transparent translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-1000 ease-out pointer-events-none" />

                {/* Cyber metrics badge */}
                <div className="absolute top-4 right-4 flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-black/75 backdrop-blur-md border border-cyber-purple/40 text-[10px] font-mono font-bold text-white shadow-[0_0_8px_rgba(139,92,246,0.3)]">
                  <Activity className="w-3 h-3 text-cyber-purple shadow-[0_0_3px_#8b5cf6]" />
                  <span>{project.metrics.value} {project.metrics.name.split(" ")[0]}</span>
                </div>
              </div>

              {/* Card Body */}
              <div className="p-6 flex-1 flex flex-col justify-between">
                
                <div>
                  <h3 className="text-base sm:text-lg font-display font-black text-white group-hover:text-cyber-purple transition-colors duration-300 leading-snug">
                    {project.title}
                  </h3>
                  <p className="text-xs text-slate-400 mt-3 leading-relaxed font-normal">
                    {project.desc}
                  </p>
                </div>

                <div className="mt-6">
                  {/* Tech stack tags */}
                  <div className="flex flex-wrap gap-1.5 mb-5">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="px-2 py-0.5 rounded text-[9px] font-mono font-semibold bg-white/5 border border-white/5 text-slate-400"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  {/* Divider line */}
                  <div className="h-[1px] bg-white/5 w-full mb-4" />

                  {/* Actions footer */}
                  <div className="flex items-center justify-between">
                    <span className="flex items-center gap-1 text-[9px] font-mono text-slate-500 uppercase">
                      <Sparkles className="w-3 h-3 text-cyber-pink" />
                      SYSTEM_{project.id}
                    </span>
                    
                    <div className="flex items-center gap-3">
                      <MagneticButton>
                        <a
                          href={project.githubUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="w-8 h-8 rounded-full bg-white/5 border border-white/5 hover:border-white/10 hover:bg-white/10 flex items-center justify-center text-slate-400 hover:text-white transition-colors"
                          title="View Source on GitHub"
                        >
                          <Github className="w-4 h-4" />
                        </a>
                      </MagneticButton>

                      {project.demoUrl ? (
                        <MagneticButton>
                          <a
                            href={project.demoUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="w-8 h-8 rounded-full bg-white/5 border border-white/5 hover:border-white/10 hover:bg-white/10 flex items-center justify-center text-slate-400 hover:text-white transition-colors"
                            title="Launch Live Application"
                          >
                            <ExternalLink className="w-4 h-4" />
                          </a>
                        </MagneticButton>
                      ) : (
                        <div
                          className="w-8 h-8 rounded-full bg-white/5 border border-white/5 flex items-center justify-center text-slate-600 cursor-not-allowed opacity-50"
                          title="No Live Demo Available"
                        >
                          <ExternalLink className="w-4 h-4" />
                        </div>
                      )}
                    </div>
                  </div>

                </div>

              </div>

            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
