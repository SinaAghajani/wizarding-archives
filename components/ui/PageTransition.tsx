"use client";

import { motion } from "motion/react";

export default function PageTransition() {
  return (
    <motion.div
      initial={{ scaleY: 1 }}
      animate={{ scaleY: 0 }}
      transition={{
        duration: 0.8,
        ease: [0.76, 0, 0.24, 1],
      }}
      className="pointer-events-none fixed inset-0 z-100 origin-top bg-[#08070b]"
    />
  );
}
