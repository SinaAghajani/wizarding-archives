import type { CSSProperties } from "react";

interface GlowProps {
  size?: number | string;
  opacity?: number;
  color?: string;
  blur?: number;
  className?: string;
}

export default function Glow({
  size = 300,
  opacity = 0.12,
  color = "201, 164, 92",
  blur = 100,
  className = "",
}: GlowProps) {
  const style: CSSProperties = {
    width: size,
    height: size,
    opacity,
    background: `rgb(${color})`,
    filter: `blur(${blur}px)`,
  };

  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none absolute rounded-full ${className}`}
      style={style}
    />
  );
}
