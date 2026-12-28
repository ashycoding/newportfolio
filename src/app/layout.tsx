import type { Metadata, Viewport } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains-mono",
  display: "swap",
});

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#09090b",
};

export const metadata: Metadata = {
  title: "Ashok Gangwar — Software Engineer & Data Analyst",
  description:
    "B.Tech AI & ML student at KIET Group of Institutions building production full-stack applications and data-driven analytics systems.",
  keywords: [
    "Ashok Gangwar",
    "Software Engineer",
    "Full Stack Developer",
    "Data Analyst",
    "Java Developer",
    "MERN Stack",
    "Spring Boot",
    "AI & ML",
    "KIET Group of Institutions",
  ],
  authors: [{ name: "Ashok Gangwar" }],
  openGraph: {
    title: "Ashok Gangwar — Software Engineer & Data Analyst",
    description:
      "Production full-stack projects (CampusResolve, ExpenseFlow, TradeX) and data analytics engineering.",
    type: "website",
    locale: "en_US",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${jetbrainsMono.variable} dark scroll-smooth`}>
      <body className="min-h-screen bg-[#09090b] text-zinc-100 font-sans antialiased selection:bg-indigo-500/30 selection:text-white overflow-x-hidden">
        {children}
      </body>
    </html>
  );
}
