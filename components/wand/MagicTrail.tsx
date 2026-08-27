"use client";

import { useEffect, useRef } from "react";

interface Point {
  x: number;
  y: number;
  life: number;
}

export default function MagicTrail() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;

    if (!canvas) return;

    const context = canvas.getContext("2d");

    if (!context) return;

    let animationFrame = 0;
    const points: Point[] = [];

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      const dpr = window.devicePixelRatio || 1;

      canvas.width = rect.width * dpr;
      canvas.height = rect.height * dpr;

      context.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const move = (event: MouseEvent) => {
      const rect = canvas.getBoundingClientRect();

      points.push({
        x: event.clientX - rect.left,
        y: event.clientY - rect.top,
        life: 1,
      });

      if (points.length > 35) {
        points.shift();
      }
    };

    const render = () => {
      const rect = canvas.getBoundingClientRect();

      context.clearRect(0, 0, rect.width, rect.height);

      points.forEach((point, index) => {
        point.life -= 0.025;

        const alpha = Math.max(point.life, 0);
        const size = Math.max(1, alpha * 4);

        context.beginPath();
        context.arc(point.x, point.y, size, 0, Math.PI * 2);
        context.fillStyle = `rgba(201, 164, 92, ${alpha * 0.7})`;
        context.fill();

        if (index > 0) {
          const previous = points[index - 1];

          context.beginPath();
          context.moveTo(previous.x, previous.y);
          context.lineTo(point.x, point.y);
          context.strokeStyle = `rgba(201, 164, 92, ${alpha * 0.2})`;
          context.lineWidth = 1;
          context.stroke();
        }
      });

      while (points.length && points[0].life <= 0) {
        points.shift();
      }

      animationFrame = requestAnimationFrame(render);
    };

    resize();
    window.addEventListener("resize", resize);
    window.addEventListener("mousemove", move);
    animationFrame = requestAnimationFrame(render);

    return () => {
      window.removeEventListener("resize", resize);
      window.removeEventListener("mousemove", move);
      cancelAnimationFrame(animationFrame);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="pointer-events-none absolute inset-0 h-full w-full"
    />
  );
}
