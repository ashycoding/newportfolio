import Reveal from "@/components/ui/Reveal";

const stats = [
  { label: "CGPA", value: "8.3" },
  { label: "LeetCode", value: "350+" },
  { label: "AWS Certified", value: "2×" },
  { label: "Live Apps", value: "3" },
];

const skills = [
  { group: "Languages", items: "Java, Python, JavaScript, SQL" },
  { group: "Full-Stack", items: "React, Next.js, Spring Boot, Node.js, Express, Tailwind CSS" },
  { group: "Databases", items: "MongoDB, MySQL, Firebase, H2" },
  { group: "Data & ML", items: "Pandas, NumPy, Scikit-Learn, Power BI, Tableau, EDA" },
  { group: "Cloud & Tools", items: "AWS, Docker, Git, GitHub, Postman" },
];

export default function About() {
  return (
    <section id="about" className="max-w-5xl mx-auto px-6 py-20 border-t border-zinc-800/70">
      <Reveal>
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12">
          <div className="md:col-span-5">
            <h2 className="text-2xl font-medium tracking-[-0.02em] text-white">
              About
            </h2>
            <p className="mt-4 text-sm text-zinc-400 leading-relaxed">
              B.Tech AI &amp; ML student at KIET Group of Institutions (2024–Present).
              Focused on shipping dependable backend APIs and clean interfaces with
              Java (Spring Boot) and JavaScript (MERN), backed by data analytics and
              AWS cloud skills.
            </p>

            <div className="mt-8 grid grid-cols-4 gap-4 pt-6 border-t border-zinc-800/70">
              {stats.map((s) => (
                <div key={s.label}>
                  <p className="text-lg font-medium text-white">{s.value}</p>
                  <p className="text-xs text-zinc-500 mt-0.5">{s.label}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="md:col-span-7 md:pl-8">
            <h3 className="text-sm font-medium text-zinc-300 mb-5">
              Technical Stack
            </h3>
            <dl className="divide-y divide-zinc-800/70">
              {skills.map((s) => (
                <div
                  key={s.group}
                  className="py-3.5 px-2 -mx-2 rounded-md grid grid-cols-1 sm:grid-cols-3 gap-1 sm:gap-4 transition-colors hover:bg-white/[0.02]"
                >
                  <dt className="text-xs font-mono text-zinc-500">{s.group}</dt>
                  <dd className="sm:col-span-2 text-sm text-zinc-300">{s.items}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
