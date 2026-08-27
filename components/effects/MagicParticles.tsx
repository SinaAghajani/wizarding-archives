"use client";

import { useEffect, useRef } from "react";

interface Particle {
  x: number;
  y: number;
  size: number;
  speed: number;
  drift: number;
  opacity: number;
  phase: number;
}

export default function MagicParticles() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;

    if (!canvas) return;

    const context = canvas.getContext("2d");

    if (!context) return;

    let animationFrame = 0;
    let width = 0;
    let height = 0;
    const particles: Particle[] = [];

    const createParticles = () => {
      particles.length = 0;

      const count = Math.min(110, Math.floor((width * height) / 13000));

      for (let i = 0; i < count; i++) {
        particles.push({
          x: Math.random() * width,
          y: Math.random() * height,
          size: Math.random() * 2 + 0.4,
          speed: Math.random() * 0.35 + 0.08,
          drift: Math.random() * 0.5 - 0.25,
          opacity: Math.random() * 0.6 + 0.15,
          phase: Math.random() * Math.PI * 2,
        });
      }
    };

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);

      width = rect.width;
      height = rect.height;

      canvas.width = width * dpr;
      canvas.height = height * dpr;

      context.setTransform(dpr, 0, 0, dpr, 0, 0);

      createParticles();
    };

    const render = (time: number) => {
      context.clearRect(0, 0, width, height);

      particles.forEach((particle) => {
        particle.y -= particle.speed;
        particle.x += Math.sin(time * 0.001 + particle.phase) * particle.drift;

        if (particle.y < -10) {
          particle.y = height + 10;
          particle.x = Math.random() * width;
        }

        if (particle.x < -10) particle.x = width + 10;
        if (particle.x > width + 10) particle.x = -10;

        const pulse =
          particle.opacity *
          (0.7 + Math.sin(time * 0.002 + particle.phase) * 0.3);

        context.beginPath();
        context.arc(particle.x, particle.y, particle.size, 0, Math.PI * 2);

        context.fillStyle = `rgba(230, 201, 133, ${pulse})`;
        context.shadowBlur = 10;
        context.shadowColor = "rgba(201, 164, 92, 0.6)";
        context.fill();
        context.shadowBlur = 0;
      });

      animationFrame = requestAnimationFrame(render);
    };

    resize();
    window.addEventListener("resize", resize);
    animationFrame = requestAnimationFrame(render);

    return () => {
      window.removeEventListener("resize", resize);
      cancelAnimationFrame(animationFrame);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 h-full w-full"
    />
  );
}
