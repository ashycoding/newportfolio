import Navbar from "@/components/ui/Navbar";
import Hero from "@/components/sections/Hero";
import About from "@/components/sections/About";
import CareerPaths from "@/components/sections/CareerPaths";
import ExperienceTimeline from "@/components/sections/ExperienceTimeline";
import TechUniverse from "@/components/sections/TechUniverse";
import Projects from "@/components/sections/Projects";
import Certifications from "@/components/sections/Certifications";
import Achievements from "@/components/sections/Achievements";
import Contact from "@/components/sections/Contact";

export default function Home() {
  return (
    <>
      <Navbar />
      <main className="flex-1 flex flex-col w-full">
        <Hero />
        <About />
        <CareerPaths />
        <ExperienceTimeline />
        <TechUniverse />
        <Projects />
        <Certifications />
        <Achievements />
        <Contact />
      </main>
    </>
  );
}

