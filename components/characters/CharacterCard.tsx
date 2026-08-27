"use client";

import { motion } from "motion/react";
import { ArrowUpRight } from "lucide-react";

export interface Character {
  name: string;
  role: string;
  house: string;
  image: string;
  description: string;
}

interface CharacterCardProps {
  character: Character;
  index?: number;
}

export default function CharacterCard({
  character,
  index = 0,
}: CharacterCardProps) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.7, delay: index * 0.08 }}
      whileHover={{ y: -8 }}
      className="group relative h-115 overflow-hidden rounded-sm border border-white/10 bg-[#0c0a10]"
    >
      <div
        className="absolute inset-0 bg-cover bg-center transition-transform duration-1000 ease-out group-hover:scale-110"
        style={{ backgroundImage: `url("${character.image}")` }}
      />

      <div className="absolute inset-0 bg-linear-to-t from-[#07060a] via-[#07060a]/35 to-transparent" />

      <div className="absolute inset-0 bg-[#8c6b39]/0 transition-colors duration-700 group-hover:bg-[#8c6b39]/10" />

      <div className="absolute left-5 top-5">
        <span className="rounded-full border border-[#c9a45c]/30 bg-black/30 px-3 py-1.5 font-cinzel text-[8px] uppercase tracking-[0.2em] text-[#e6c985] backdrop-blur-md">
          {character.house}
        </span>
      </div>

      <div className="absolute bottom-0 left-0 right-0 p-6">
        <p className="mb-2 font-cinzel text-[8px] uppercase tracking-[0.3em] text-[#c9a45c]">
          {character.role}
        </p>

        <div className="flex items-end justify-between gap-4">
          <h3 className="font-cinzel text-2xl text-white">{character.name}</h3>

          <motion.div
            whileHover={{ rotate: 45 }}
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-white/15 bg-black/20 text-[#e6c985] backdrop-blur-md"
          >
            <ArrowUpRight size={15} />
          </motion.div>
        </div>

        <p className="mt-3 max-h-0 overflow-hidden text-base leading-relaxed text-white/55 opacity-0 transition-all duration-700 group-hover:max-h-24 group-hover:opacity-100">
          {character.description}
        </p>
      </div>
    </motion.article>
  );
}
