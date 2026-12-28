import Reveal from "@/components/ui/Reveal";

const entries = [
  {
    period: "2026",
    title: "AWS Certified Data Engineer Associate",
    org: "Amazon Web Services",
    detail:
      "Data ingestion pipelines, serverless analytics, and lakehouse storage across S3, Glue, Athena, Redshift, and Kinesis.",
  },
  {
    period: "2025",
    title: "Java Developer Intern",
    org: "Codec Technologies",
    detail:
      "Built REST services using Java, Spring Boot, MySQL, and Hibernate ORM, improving API latency by over 15%.",
  },
  {
    period: "2025",
    title: "Data Analytics & Visualization Virtual Experiences",
    org: "Deloitte · Tata Group (Forage)",
    detail:
      "Delivered executive analytics summaries and Power BI dashboards exploring regional and segment KPIs.",
  },
  {
    period: "2024 — Present",
    title: "B.Tech, Artificial Intelligence & Machine Learning",
    org: "KIET Group of Institutions, Ghaziabad",
    detail:
      "8.3 CGPA · Best Cultural Male Award · Core focus on DSA, DBMS, OS, and Machine Learning.",
  },
];

export default function ExperienceTimeline() {
  return (
    <section id="experience" className="max-w-5xl mx-auto px-6 py-20 border-t border-zinc-800/70">
      <Reveal>
        <h2 className="text-2xl font-medium tracking-[-0.02em] text-white mb-10">
          Experience
        </h2>

        <div className="divide-y divide-zinc-800/70">
          {entries.map((entry) => (
            <div
              key={entry.title}
              className="py-6 px-3 -mx-3 rounded-lg grid grid-cols-1 sm:grid-cols-12 gap-2 sm:gap-6 transition-colors duration-200 hover:bg-white/[0.02]"
            >
              <span className="sm:col-span-3 text-xs font-mono text-zinc-500 pt-1">
                {entry.period}
              </span>
              <div className="sm:col-span-9">
                <h3 className="text-base font-medium text-white">{entry.title}</h3>
                <p className="text-sm text-zinc-400 mt-0.5">{entry.org}</p>
                <p className="text-sm text-zinc-500 mt-2 leading-relaxed max-w-2xl">
                  {entry.detail}
                </p>
              </div>
            </div>
          ))}
        </div>
      </Reveal>
    </section>
  );
}
