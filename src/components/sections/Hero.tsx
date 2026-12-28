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
    <section id="top" className="max-w-5xl mx-auto px-6 pt-20 pb-24 sm:pt-28 sm:pb-28">
      <div className="flex flex-col-reverse md:flex-row md:items-center md:justify-between gap-12">
        <div className="max-w-xl">
          <p className="text-sm font-mono text-zinc-500 mb-5">
            Software Engineer &amp; Data Analyst · Ghaziabad, India
          </p>

          <h1 className="text-4xl sm:text-5xl font-medium tracking-[-0.03em] leading-[1.12] text-white">
            Building clean web systems and data-driven software.
          </h1>

          <p className="mt-6 text-base text-zinc-400 leading-relaxed">
            I&apos;m Ashok Gangwar, a B.Tech AI &amp; ML student at KIET Group of Institutions
            (8.3 CGPA). I build full-stack apps with MERN and Spring Boot, certified by AWS
            with 350+ LeetCode problems solved.
          </p>

          <div className="mt-9 flex flex-wrap items-center gap-6">
            <a
              href="#projects"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-white border-b border-white pb-0.5 hover:text-zinc-300 hover:border-zinc-300 transition-colors"
            >
              View projects
              <ArrowDown className="w-3.5 h-3.5" />
            </a>

            <div className="flex items-center gap-4">
              {socials.map(({ label, href, icon: Icon }) => (
                <a
                  key={label}
                  href={href}
                  target={href.startsWith("mailto:") ? undefined : "_blank"}
                  rel={href.startsWith("mailto:") ? undefined : "noopener noreferrer"}
                  aria-label={label}
                  title={label}
                  className="text-zinc-500 hover:text-white transition-colors"
                >
                  <Icon className="w-4 h-4" />
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="relative w-44 sm:w-52 aspect-[4/5] rounded-xl overflow-hidden bg-zinc-900 shrink-0">
          <Image
            src="/assets/IMG_2144.JPG"
            alt="Ashok Gangwar"
            fill
            priority
            sizes="(max-width: 640px) 176px, 208px"
            className="object-cover object-top"
          />
        </div>
      </div>
    </section>
  );
}
