"use client";

import { motion } from "motion/react";

export default function HeroTitle() {
  return (
    <div className="relative">
      <motion.h1
        initial={{ opacity: 0, y: 40, scale: 0.96 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{
          duration: 1.2,
          delay: 0.7,
          ease: [0.16, 1, 0.3, 1],
        }}
        className="font-cinzel text-[clamp(3.2rem,10vw,8.5rem)] font-medium leading-[0.85] tracking-[-0.04em]"
      >
        <span className="block text-white">THE</span>
        <span className="gold-gradient block">WIZARDING</span>
        <span className="block text-white">ARCHIVES</span>
      </motion.h1>

      <motion.div
        initial={{ opacity: 0, width: 0 }}
        animate={{ opacity: 1, width: "60%" }}
        transition={{ duration: 1, delay: 1.4 }}
        className="mx-auto mt-7 h-px bg-linear-to-r from-transparent via-[#c9a45c] to-transparent"
      />
    </div>
  );
}
