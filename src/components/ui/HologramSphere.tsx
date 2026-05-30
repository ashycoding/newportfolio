"use client";

import { useEffect, useRef } from "react";

export default function HologramSphere() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animationFrameId: number;
    let width = canvas.width = 450;
    let height = canvas.height = 450;
    
    // Scale for high DPI screens
    const resize = () => {
      if (!canvas) return;
      const rect = canvas.getBoundingClientRect();
      width = canvas.width = rect.width * window.devicePixelRatio;
      height = canvas.height = rect.height * window.devicePixelRatio;
      ctx.scale(window.devicePixelRatio, window.devicePixelRatio);
      width = rect.width;
      height = rect.height;
    };
    
    resize();
    window.addEventListener("resize", resize);

    let mouse = { x: 0, y: 0, targetX: 0, targetY: 0 };

    const handleMouseMove = (e: MouseEvent) => {
      if (!canvas) return;
      const rect = canvas.getBoundingClientRect();
      // Normalized coordinates from -1 to 1
      mouse.targetX = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      mouse.targetY = ((e.clientY - rect.top) / rect.height) * 2 - 1;
    };

    window.addEventListener("mousemove", handleMouseMove);

    interface Point3D {
      x: number;
      y: number;
      z: number;
      ox: number; // original coordinates
      oy: number;
      oz: number;
      color: string;
      size: number;
    }

    const points: Point3D[] = [];
    const numPoints = 180;
    const radius = 130;

    // Distribute points evenly on a sphere (Fibonacci lattice)
    for (let i = 0; i < numPoints; i++) {
      const phi = Math.acos(1 - (2 * i) / numPoints);
      const theta = Math.sqrt(numPoints * Math.PI) * phi;

      const x = radius * Math.sin(phi) * Math.cos(theta);
      const y = radius * Math.sin(phi) * Math.sin(theta);
      const z = radius * Math.cos(phi);

      const isPink = Math.random() > 0.7;
      const color = isPink ? "217, 70, 239" : "139, 92, 246";

      points.push({
        x, y, z,
        ox: x, oy: y, oz: z,
        color,
        size: Math.random() * 2 + 1,
      });
    }

    let angleX = 0.003;
    let angleY = 0.003;

    const rotateX = (point: Point3D, angle: number) => {
      const cos = Math.cos(angle);
      const sin = Math.sin(angle);
      const y1 = point.y * cos - point.z * sin;
      const z1 = point.z * cos + point.y * sin;
      point.y = y1;
      point.z = z1;
    };

    const rotateY = (point: Point3D, angle: number) => {
      const cos = Math.cos(angle);
      const sin = Math.sin(angle);
      const x1 = point.x * cos - point.z * sin;
      const z1 = point.z * cos + point.x * sin;
      point.x = x1;
      point.z = z1;
    };

    const animate = () => {
      ctx.clearRect(0, 0, width, height);

      // Smooth mouse rotation inputs
      mouse.x += (mouse.targetX - mouse.x) * 0.05;
      mouse.y += (mouse.targetY - mouse.y) * 0.05;

      const dynamicAngleY = angleY + mouse.x * 0.015;
      const dynamicAngleX = angleX + mouse.y * 0.015;

      const centerX = width / 2;
      const centerY = height / 2;

      // Sort points by Z for painter's algorithm (render back first, front last)
      points.sort((a, b) => b.z - a.z);

      // Draw glowing background hub aura
      const glowGrad = ctx.createRadialGradient(centerX, centerY, 10, centerX, centerY, radius * 1.5);
      glowGrad.addColorStop(0, "rgba(139, 92, 246, 0.06)");
      glowGrad.addColorStop(0.5, "rgba(217, 70, 239, 0.02)");
      glowGrad.addColorStop(1, "rgba(0, 0, 0, 0)");
      ctx.fillStyle = glowGrad;
      ctx.beginPath();
      ctx.arc(centerX, centerY, radius * 1.6, 0, Math.PI * 2);
      ctx.fill();

      // Project and draw connection lines
      ctx.lineWidth = 0.45;
      ctx.strokeStyle = "rgba(139, 92, 246, 0.075)";
      
      for (let i = 0; i < points.length; i++) {
        const p1 = points[i];
        
        // Rotate point
        rotateY(p1, dynamicAngleY);
        rotateX(p1, dynamicAngleX);

        // Limit connections to save performance & prevent clutter
        let connections = 0;
        for (let j = i + 1; j < points.length; j++) {
          if (connections > 2) break;
          const p2 = points[j];
          const dist = Math.sqrt(
            Math.pow(p1.x - p2.x, 2) +
            Math.pow(p1.y - p2.y, 2) +
            Math.pow(p1.z - p2.z, 2)
          );

          if (dist < 60) {
            connections++;
            // 3D perspective mapping
            const fov = 350;
            const scale1 = fov / (fov + p1.z);
            const scale2 = fov / (fov + p2.z);
            
            const x1 = centerX + p1.x * scale1;
            const y1 = centerY + p1.y * scale1;
            const x2 = centerX + p2.x * scale2;
            const y2 = centerY + p2.y * scale2;

            ctx.beginPath();
            ctx.moveTo(x1, y1);
            ctx.lineTo(x2, y2);
            // Dynamic alpha based on distance & depth
            const alpha = (1 - dist / 60) * 0.15 * (fov / (fov + (p1.z + p2.z) / 2));
            ctx.strokeStyle = `rgba(139, 92, 246, ${alpha})`;
            ctx.stroke();
          }
        }
      }

      // Draw points with perspective size & alpha
      points.forEach((point) => {
        const fov = 350;
        const scale = fov / (fov + point.z);
        const x = centerX + point.x * scale;
        const y = centerY + point.y * scale;

        // Size scaling based on Z position
        const drawSize = Math.max(0.5, point.size * scale);
        // Alpha scaling: brighter in front, dimmer in back
        const alpha = Math.min(1, Math.max(0.1, (1.2 - (point.z + radius) / (radius * 2)) * 0.95));

        ctx.save();
        ctx.beginPath();
        ctx.arc(x, y, drawSize, 0, Math.PI * 2);
        
        ctx.fillStyle = `rgba(${point.color}, ${alpha})`;
        
        // Glow for closest points in front
        if (point.z < -40) {
          ctx.shadowBlur = drawSize * 3;
          ctx.shadowColor = `rgb(${point.color})`;
        }
        
        ctx.fill();
        ctx.restore();
      });

      // Orbit Ring 1 (diagonal)
      ctx.strokeStyle = "rgba(217, 70, 239, 0.1)";
      ctx.lineWidth = 1;
      ctx.save();
      ctx.translate(centerX, centerY);
      ctx.rotate(angleX * 10 + mouse.x * 0.1);
      ctx.scale(1.35, 0.35);
      ctx.beginPath();
      ctx.arc(0, 0, radius, 0, Math.PI * 2);
      ctx.stroke();
      ctx.restore();

      // Orbit Ring 2 (opposite diagonal)
      ctx.strokeStyle = "rgba(139, 92, 246, 0.08)";
      ctx.lineWidth = 1;
      ctx.save();
      ctx.translate(centerX, centerY);
      ctx.rotate(-angleX * 7 - mouse.y * 0.1);
      ctx.scale(1.45, 0.25);
      ctx.beginPath();
      ctx.arc(0, 0, radius, 0, Math.PI * 2);
      ctx.stroke();
      ctx.restore();

      angleX += 0.001;
      angleY += 0.001;

      animationFrameId = requestAnimationFrame(animate);
    };

    animate();

    return () => {
      window.removeEventListener("resize", resize);
      window.removeEventListener("mousemove", handleMouseMove);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <div className="relative w-full h-full flex items-center justify-center">
      {/* Visual neon light beams in the background */}
      <div className="absolute w-72 h-72 rounded-full bg-cyber-purple/10 blur-[120px] pointer-events-none animate-pulse-slow z-0" />
      <div className="absolute w-64 h-64 rounded-full bg-cyber-pink/5 blur-[100px] pointer-events-none animate-pulse-slow delay-1000 z-0" />
      
      {/* Canvas */}
      <canvas
        ref={canvasRef}
        className="w-[280px] h-[280px] sm:w-[380px] sm:h-[380px] md:w-[450px] md:h-[450px] relative z-10 select-none pointer-events-auto"
      />
    </div>
  );
}
