"use client";

import { motion } from "framer-motion";
import { ShieldCheck, Calendar, ArrowUpRight } from "lucide-react";
import MagneticButton from "../ui/MagneticButton";

interface Certificate {
  title: string;
  issuer: string;
  date: string;
  idCode: string;
  glowColor: string;
  verifyUrl: string;
}

export default function Certifications() {
  const certifications: Certificate[] = [
    {
      title: "AWS Certified Data Engineer Associate",
      issuer: "Amazon Web Services (AWS)",
      date: "2026",
      idCode: "AWS-DEA-ASSOCIATE",
      glowColor: "#06b6d4", // Blue
      verifyUrl: "https://cp.certmetrics.com/amazon/en/public/verify/credential/94c40d45a53f41b1870feac93aff49d4"
    },
    {
      title: "AWS Certified Cloud Practitioner",
      issuer: "Amazon Web Services (AWS)",
      date: "2025",
      idCode: "AWS-CCP-PRACTITIONER",
      glowColor: "#8b5cf6", // Purple
      verifyUrl: "https://cp.certmetrics.com/amazon/en/public/verify/credential/5d1921fdb09d4a9184401a774443d093"
    },
    {
      title: "Tata Data Visualization Virtual Experience",
      issuer: "Tata Group // Forage",
      date: "2025",
      idCode: "TATA-DV-FORAGE",
      glowColor: "#d946ef", // Pink
      verifyUrl: "https://drive.google.com/file/d/1yPSfScnpDlhzztMewzhCzIQq62WeMG8S/view"
    },
    {
      title: "Deloitte Data Analytics Virtual Experience",
      issuer: "Deloitte // Forage",
      date: "2025",
      idCode: "DELOITTE-DA-FORAGE",
      glowColor: "#06b6d4", // Blue
      verifyUrl: "https://drive.google.com/file/d/1LP7FH2iKCd0sBCSYS7EXGXjlWgwirK--/view"
    },
    {
      title: "Java Developer Intern Credentials",
      issuer: "Codec Technologies",
      date: "2025",
      idCode: "CODEC-TECH-JAVA",
      glowColor: "#8b5cf6", // Purple
      verifyUrl: "https://drive.google.com/file/d/1iC8ehk9RMSlq1--4mEsoWAngI8P95N0z/view"
    },
    {
      title: "ER Modeling & NoSQL Database Systems",
      issuer: "Infosys Springboard",
      date: "2024",
      idCode: "INFOSYS-SPRINGBOARD-ER",
      glowColor: "#d946ef", // Pink
      verifyUrl: "https://drive.google.com/drive/folders/1X1NgmONgLsssZg9qCvOg0WWOPAsW0eP8"
    }
  ];

  return (
    <section id="certifications" className="relative py-24 sm:py-32 w-full overflow-hidden">
      {/* Background orbs */}
      <div className="absolute top-[20%] right-[-15%] w-[35rem] h-[35rem] rounded-full bg-cyber-pink/5 blur-[120px] pointer-events-none z-0" />
      <div className="absolute bottom-[20%] left-[-10%] w-[30rem] h-[30rem] rounded-full bg-cyber-purple/5 blur-[110px] pointer-events-none z-0" />

      <div className="max-w-7xl mx-auto px-6 sm:px-12 w-full relative z-10">
        
        {/* Section Header */}
        <div className="flex flex-col items-start mb-16">
          <div className="flex items-center gap-2 mb-3">
            <span className="font-mono text-xs uppercase tracking-widest text-cyber-purple font-bold">06 // CREDENTIALS</span>
            <div className="w-12 h-[1px] bg-cyber-purple/40" />
          </div>
          <h2 className="text-3xl sm:text-5xl font-display font-black text-white tracking-tight">
            Certifications.
          </h2>
          <p className="text-sm sm:text-base text-slate-400 mt-4 max-w-xl font-normal leading-relaxed">
            Verified academic, systems, cloud, and virtual internship achievements issued by global technology institutions.
          </p>
        </div>

        {/* Certifications Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-12">
          {certifications.map((cert, index) => (
            <motion.div
              key={cert.idCode}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.5, delay: index * 0.08 }}
              className="glass-panel p-6 rounded-2xl border border-white/5 hover:border-cyber-purple/30 hover:shadow-[0_0_20px_rgba(139,92,246,0.04)] group relative flex flex-col justify-between"
            >
              {/* Top Accent Icon & Verification Link */}
              <div className="flex justify-between items-start mb-6">
                <div
                  className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center border border-white/10 group-hover:border-white/20 transition-all duration-300"
                  style={{
                    boxShadow: `0 0 15px ${cert.glowColor}1a`
                  }}
                >
                  <ShieldCheck
                    className="w-5 h-5 transition-colors duration-300"
                    style={{ color: cert.glowColor }}
                  />
                </div>
                
                <MagneticButton>
                  <a
                    href={cert.verifyUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-8 h-8 rounded-full bg-white/5 border border-white/5 hover:border-white/15 flex items-center justify-center text-slate-500 hover:text-white transition-colors"
                    title="Verify Credential"
                  >
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </a>
                </MagneticButton>
              </div>

              {/* Title & Issuer Info */}
              <div className="flex-1 flex flex-col justify-center">
                <h3 className="text-sm sm:text-base font-display font-extrabold text-white leading-snug group-hover:text-cyber-purple transition-colors duration-300">
                  {cert.title}
                </h3>
                <p className="text-xs text-slate-400 font-medium mt-2">
                  {cert.issuer}
                </p>
              </div>

              {/* Footer Meta Details */}
              <div className="border-t border-white/5 pt-4 mt-6 flex items-center justify-between">
                <div className="flex items-center gap-1.5 font-mono text-[9px] text-slate-500 uppercase">
                  <Calendar className="w-3.5 h-3.5" />
                  <span>ISSUED {cert.date}</span>
                </div>
                <span className="font-mono text-[8px] tracking-wider text-slate-600 bg-white/5 px-2 py-0.5 rounded border border-white/5">
                  {cert.idCode}
                </span>
              </div>

            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
