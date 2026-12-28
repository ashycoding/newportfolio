import Navbar from "@/components/ui/Navbar";
import ScrollProgress from "@/components/ui/ScrollProgress";
import Hero from "@/components/sections/Hero";
import Projects from "@/components/sections/Projects";
import About from "@/components/sections/About";
import ExperienceTimeline from "@/components/sections/ExperienceTimeline";
import Certifications from "@/components/sections/Certifications";
import Contact from "@/components/sections/Contact";

export default function Home() {
  return (
    <div className="relative min-h-screen flex flex-col bg-[#09090b] text-zinc-100">
      {/* Subtle top dot-grid & soft ambient light */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-x-0 top-0 h-[560px] bg-dots-subtle opacity-[0.18] [mask-image:radial-gradient(ellipse_65%_70%_at_50%_0%,#000_25%,transparent_100%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none fixed -top-32 left-1/2 -translate-x-1/2 w-[52rem] h-[22rem] rounded-full bg-zinc-200/[0.045] blur-[110px]"
      />

      <ScrollProgress />
      <Navbar />
      <main className="relative z-10 flex-1">
        <Hero />
        <Projects />
        <About />
        <ExperienceTimeline />
        <Certifications />
        <Contact />
      </main>
    </div>
  );
}
