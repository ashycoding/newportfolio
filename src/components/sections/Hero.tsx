import Image from "next/image";
import { ArrowDown, Code2, Github, Linkedin, Mail } from "lucide-react";

const socials = [
  { label: "GitHub", href: "https://github.com/ashycoding", icon: Github },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/gangwarashok/", icon: Linkedin },
  { label: "LeetCode", href: "https://leetcode.com/u/ashok_codes/", icon: Code2 },
  { label: "Email", href: "mailto:gangwarashok09@gmail.com", icon: Mail },
];

export default function Hero() {
  return (
    <section id="top" className="max-w-5xl mx-auto px-6 pt-16 pb-20 sm:pt-24 sm:pb-28">
      <div className="flex flex-col-reverse md:flex-row md:items-center md:justify-between gap-12">
        <div className="max-w-xl">
          <p className="animate-fade-up text-xs font-mono uppercase tracking-[0.16em] text-zinc-500 mb-5 flex items-center gap-2.5">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse" />
            Software Engineer &amp; Data Analyst · Ghaziabad
          </p>

          <h1 className="animate-fade-up-1 text-4xl sm:text-5xl font-medium tracking-[-0.03em] leading-[1.1] text-white">
            Building clean web systems and{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-zinc-100 via-zinc-300 to-zinc-500">
              data-driven software.
            </span>
          </h1>

          <p className="animate-fade-up-2 mt-6 text-base text-zinc-400 leading-relaxed">
            I&apos;m Ashok Gangwar, a B.Tech AI &amp; ML student at KIET Group of Institutions
            (8.3 CGPA). I build full-stack apps with MERN and Spring Boot, certified by AWS
            with 350+ LeetCode problems solved.
          </p>

          <div className="animate-fade-up-3 mt-9 flex flex-wrap items-center gap-5">
            <a
              href="#projects"
              className="group inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-zinc-100 text-zinc-950 text-sm font-medium hover:bg-white transition-all duration-200 hover:shadow-[0_0_24px_-6px_rgba(255,255,255,0.35)]"
            >
              View projects
              <ArrowDown className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-y-0.5" />
            </a>

            <div className="flex items-center gap-1.5">
              {socials.map(({ label, href, icon: Icon }) => (
                <a
                  key={label}
                  href={href}
                  target={href.startsWith("mailto:") ? undefined : "_blank"}
                  rel={href.startsWith("mailto:") ? undefined : "noopener noreferrer"}
                  aria-label={label}
                  title={label}
                  className="inline-flex h-9 w-9 items-center justify-center rounded-lg text-zinc-400 hover:text-white hover:bg-white/[0.06] transition-all duration-200"
                >
                  <Icon className="w-4 h-4" />
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="animate-fade-up-2 group relative w-full max-w-[300px] sm:max-w-[340px] shrink-0">
          {/* Subtle ambient glow behind the marble reflection portrait */}
          <div
            aria-hidden="true"
            className="absolute -inset-2 rounded-2xl bg-gradient-to-tr from-amber-500/[0.07] via-transparent to-zinc-300/[0.08] blur-2xl opacity-70 group-hover:opacity-100 transition-opacity duration-500"
          />
          <div className="relative aspect-[4/3] w-full rounded-2xl overflow-hidden bg-zinc-900 border border-white/[0.1] shadow-[0_24px_60px_-20px_rgba(0,0,0,0.85)]">
            <Image
              src="/assets/profile.jpeg"
              alt="Ashok Gangwar"
              fill
              priority
              sizes="(max-width: 640px) 300px, 340px"
              className="object-cover object-center transition-transform duration-700 ease-out group-hover:scale-[1.04]"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 ring-1 ring-inset ring-white/[0.08] rounded-2xl"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
