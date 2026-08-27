"use client";

import { motion } from "motion/react";
import type { ArchiveEntry } from "./ArchiveBook";

interface ArchivePageProps {
  entry: ArchiveEntry;
  index?: number;
}

export default function ArchivePage({ entry, index = 0 }: ArchivePageProps) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.08 }}
      whileHover={{ y: -4 }}
      className="group relative overflow-hidden rounded-sm border border-[#a17c43]/20 bg-[#21170e]/70 p-6 text-left transition-colors hover:border-[#c9a45c]/50"
    >
      {entry.image && (
        <div
          className="absolute inset-0 bg-cover bg-center opacity-10 transition-opacity duration-500 group-hover:opacity-20"
          style={{ backgroundImage: `url("${entry.image}")` }}
        />
      )}

      <div className="relative">
        <p className="font-cinzel text-[8px] uppercase tracking-[0.3em] text-[#c9a45c]/60">
          {entry.subtitle}
        </p>

        <h3 className="mt-3 font-cinzel text-xl text-[#e6c985]">
          {entry.title}
        </h3>

        <p className="mt-3 text-base leading-relaxed text-[#d8c9b1]/50">
          {entry.content}
        </p>
      </div>
    </motion.article>
  );
}
