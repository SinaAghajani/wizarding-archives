"use client";

import { motion } from "motion/react";
import { BookOpen } from "lucide-react";
import ArchivePage from "./ArchivePage";

export interface ArchiveEntry {
  title: string;
  subtitle: string;
  content: string;
  image?: string;
}

interface ArchiveBookProps {
  entries: ArchiveEntry[];
}

export default function ArchiveBook({ entries }: ArchiveBookProps) {
  return (
    <div className="relative mx-auto max-w-5xl">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="relative overflow-hidden rounded-md border border-[#a17c43]/30 bg-[#17110c] shadow-2xl"
      >
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(201,164,92,0.08),transparent_65%)]" />

        <div className="relative flex min-h-140 flex-col items-center justify-center p-10 text-center">
          <BookOpen size={42} className="mb-8 text-[#c9a45c]" />

          <p className="font-cinzel text-[9px] uppercase tracking-[0.4em] text-[#c9a45c]">
            Ancient Records
          </p>

          <h2 className="mt-5 font-cinzel text-4xl text-[#e6c985] sm:text-5xl">
            The Archives
          </h2>

          <p className="mt-5 max-w-xl text-lg leading-relaxed text-[#c9a45c]/50">
            A collection of stories, legends and forgotten fragments from the
            magical world.
          </p>

          <div className="mt-12 grid w-full max-w-3xl grid-cols-1 gap-3 sm:grid-cols-2">
            {entries.map((entry, index) => (
              <ArchivePage key={entry.title} entry={entry} index={index} />
            ))}
          </div>
        </div>
      </motion.div>
    </div>
  );
}
