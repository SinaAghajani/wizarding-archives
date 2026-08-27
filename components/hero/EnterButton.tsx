"use client";

import { ArrowDown } from "lucide-react";
import { motion } from "motion/react";

export default function EnterButton() {
  return (
    <motion.a
      href="/archives"
      whileHover={{ scale: 1.04 }}
      whileTap={{ scale: 0.97 }}
      className="group relative inline-flex items-center gap-4 overflow-hidden rounded-full border border-[#c9a45c]/50 bg-[#0c0910]/50 px-7 py-4 font-cinzel text-[10px] uppercase tracking-[0.25em] text-[#e6c985] backdrop-blur-md transition-colors duration-500 hover:border-[#e6c985] hover:bg-[#c9a45c]/10"
    >
      <span className="absolute inset-0 -translate-x-full bg-linear-to-r from-transparent via-[#c9a45c]/10 to-transparent transition-transform duration-700 group-hover:translate-x-full" />

      <span className="relative">Enter the Archives</span>

      <ArrowDown
        size={14}
        className="relative transition-transform duration-500 group-hover:translate-y-1"
      />
    </motion.a>
  );
}
