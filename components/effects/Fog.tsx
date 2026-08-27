"use client";

import { motion } from "motion/react";

interface FogProps {
  className?: string;
}

export default function Fog({ className = "" }: FogProps) {
  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`}
    >
      <motion.div
        animate={{
          x: ["-10%", "10%", "-10%"],
          opacity: [0.12, 0.25, 0.12],
        }}
        transition={{
          duration: 18,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="absolute left-[-20%] bottom-[-10%] h-[45%] w-[80%] rounded-full bg-[#b9a7c7]/10 blur-[90px]"
      />

      <motion.div
        animate={{
          x: ["10%", "-15%", "10%"],
          opacity: [0.08, 0.2, 0.08],
        }}
        transition={{
          duration: 24,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="absolute right-[-20%] bottom-[5%] h-[40%] w-[75%] rounded-full bg-[#d7c8b4]/10 blur-[100px]"
      />
    </div>
  );
}
