"use client";

import { motion } from "framer-motion";
import { ArrowUpRight, ShieldCheck } from "lucide-react";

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
    <section id="certifications" className="max-w-6xl mx-auto px-6 py-20 sm:py-24 border-t border-white/[0.06]">
      <div className="mb-12">
        <p className="font-mono text-xs uppercase tracking-[0.16em] text-zinc-500 mb-2">
          Credentials
        </p>
        <h2 className="text-3xl sm:text-4xl font-semibold tracking-[-0.02em] text-white">
          Certifications
        </h2>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {certifications.map((cert, idx) => (
          <motion.a
            key={cert.title}
            href={cert.verifyUrl}
            target="_blank"
            rel="noopener noreferrer"
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.35, delay: (idx % 3) * 0.05 }}
            className="group rounded-xl border border-white/[0.08] bg-[#111114] p-5 flex flex-col justify-between gap-5 hover:border-white/20 hover:bg-[#141418] transition-colors"
          >
            <div className="flex items-start justify-between gap-3">
              <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
              <ArrowUpRight className="w-4 h-4 text-zinc-500 group-hover:text-white group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all shrink-0" />
            </div>
            <div>
              <h3 className="text-sm font-semibold text-white leading-snug">
                {cert.title}
              </h3>
              <div className="mt-2 flex items-center justify-between text-xs text-zinc-400">
                <span>{cert.issuer}</span>
                <span className="font-mono text-zinc-500">{cert.year}</span>
              </div>
            </div>
          </motion.a>
        ))}
      </div>
    </section>
  );
}
