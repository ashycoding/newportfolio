import { ArrowUpRight } from "lucide-react";
import Reveal from "@/components/ui/Reveal";

const certifications = [
  {
    title: "AWS Certified Data Engineer Associate",
    issuer: "Amazon Web Services",
    year: "2026",
    verifyUrl: "https://cp.certmetrics.com/amazon/en/public/verify/credential/94c40d45a53f41b1870feac93aff49d4",
  },
  {
    title: "AWS Certified Cloud Practitioner",
    issuer: "Amazon Web Services",
    year: "2025",
    verifyUrl: "https://cp.certmetrics.com/amazon/en/public/verify/credential/5d1921fdb09d4a9184401a774443d093",
  },
  {
    title: "Tata Data Visualization Virtual Experience",
    issuer: "Tata Group · Forage",
    year: "2025",
    verifyUrl: "https://drive.google.com/file/d/1yPSfScnpDlhzztMewzhCzIQq62WeMG8S/view",
  },
  {
    title: "Deloitte Data Analytics Virtual Experience",
    issuer: "Deloitte · Forage",
    year: "2025",
    verifyUrl: "https://drive.google.com/file/d/1LP7FH2iKCd0sBCSYS7EXGXjlWgwirK--/view",
  },
  {
    title: "Java Developer Intern Credential",
    issuer: "Codec Technologies",
    year: "2025",
    verifyUrl: "https://drive.google.com/file/d/1iC8ehk9RMSlq1--4mEsoWAngI8P95N0z/view",
  },
  {
    title: "ER Modeling & NoSQL Database Systems",
    issuer: "Infosys Springboard",
    year: "2024",
    verifyUrl: "https://drive.google.com/drive/folders/1X1NgmONgLsssZg9qCvOg0WWOPAsW0eP8",
  },
];

export default function Certifications() {
  return (
    <section id="certifications" className="max-w-5xl mx-auto px-6 py-20 border-t border-zinc-800/70">
      <Reveal>
        <h2 className="text-2xl font-medium tracking-[-0.02em] text-white mb-10">
          Certifications
        </h2>

        <div className="divide-y divide-zinc-800/70">
          {certifications.map((cert) => (
            <a
              key={cert.title}
              href={cert.verifyUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group py-4 px-3 -mx-3 rounded-lg flex items-center justify-between gap-4 transition-colors duration-200 hover:bg-white/[0.025]"
            >
              <div className="min-w-0">
                <h3 className="text-sm font-medium text-zinc-200 group-hover:text-white transition-colors">
                  {cert.title}
                </h3>
                <p className="text-xs text-zinc-500 mt-0.5">{cert.issuer}</p>
              </div>
              <div className="flex items-center gap-4 shrink-0">
                <span className="text-xs font-mono text-zinc-500">{cert.year}</span>
                <ArrowUpRight className="w-4 h-4 text-zinc-600 transition-all duration-200 group-hover:text-white group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </div>
            </a>
          ))}
        </div>
      </Reveal>
    </section>
  );
}
