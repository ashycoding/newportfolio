import Navbar from "@/components/ui/Navbar";
import Hero from "@/components/sections/Hero";
import Projects from "@/components/sections/Projects";
import About from "@/components/sections/About";
import ExperienceTimeline from "@/components/sections/ExperienceTimeline";
import Certifications from "@/components/sections/Certifications";
import Contact from "@/components/sections/Contact";

export default function Home() {
  return (
    <div className="relative min-h-screen flex flex-col">
      {/* Subtle architectural grid backdrop */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 bg-grid-subtle [mask-image:radial-gradient(ellipse_75%_55%_at_50%_0%,#000_40%,transparent_100%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none fixed top-0 left-1/2 -translate-x-1/2 w-[56rem] h-[28rem] rounded-full bg-indigo-500/[0.07] blur-[120px]"
      />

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
