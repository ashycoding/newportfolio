"use client";

import { useEffect, useState } from "react";

export default function ScrollProgress() {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const onScroll = () => {
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(docHeight > 0 ? Math.min(100, (window.scrollY / docHeight) * 100) : 0);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div aria-hidden="true" className="fixed top-0 left-0 right-0 h-[1.5px] z-50 pointer-events-none">
      <div
        className="h-full bg-gradient-to-r from-zinc-500 via-zinc-200 to-white transition-[width] duration-75"
        style={{ width: `${progress}%` }}
      />
    </div>
  );
}
