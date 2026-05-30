import type { Metadata } from "next";
import "./globals.css";
import SmoothScroll from "@/components/ui/SmoothScroll";
import ScrollProgress from "@/components/ui/ScrollProgress";
import CustomCursor from "@/components/ui/CustomCursor";
import BackgroundParticles from "@/components/ui/BackgroundParticles";

export const viewport = {
  width: "device-width",
  initialScale: 1.0,
};

export const metadata: Metadata = {
  title: "Ashok Gangwar | Software Engineer & Data Analyst",
  description: "B.Tech AI & ML student, Full Stack Developer and Data Analyst building intelligent systems, scalable applications, and data-driven solutions.",
  keywords: [
    "Ashok Gangwar",
    "Software Engineer",
    "Data Analyst",
    "Java Developer",
    "Full Stack Developer",
    "AI & ML Student",
    "Ghaziabad",
    "India",
    "KIET Group of Institutions"
  ],
  authors: [{ name: "Ashok Gangwar" }],
  openGraph: {
    title: "Ashok Gangwar | Software Engineer & Data Analyst",
    description: "B.Tech AI & ML student building intelligent systems, scalable applications, and data-driven solutions.",
    type: "website",
    locale: "en_US",
  }
};


export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark h-full antialiased selection:bg-cyber-purple/30 selection:text-white">
      <body className="min-h-full flex flex-col bg-[#030303] text-slate-100 font-display relative overflow-x-hidden">
        {/* Subtle Film Grain Noise Overlay */}
        <div className="noise-bg" />
        
        {/* Glowing Background Particle Canvas */}
        <BackgroundParticles />
        
        {/* Smooth Scrolling Provider */}
        <SmoothScroll>
          {/* Top Scroll Indicator */}
          <ScrollProgress />
          
          {/* Smooth Cursor Element */}
          <CustomCursor />
          
          {/* App Core Wrapper */}
          <div className="relative z-10 flex-1 flex flex-col">
            {children}
          </div>
        </SmoothScroll>
      </body>
    </html>
  );
}
