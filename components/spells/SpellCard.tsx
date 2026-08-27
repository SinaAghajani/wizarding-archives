"use client";

import { motion } from "motion/react";
import { Sparkles } from "lucide-react";

export interface Spell {
  name: string;
  pronunciation: string;
  type: string;
  description: string;
  effect: string;
}

interface SpellCardProps {
  spell: Spell;
  onCast?: (spell: Spell) => void;
}

export default function SpellCard({ spell, onCast }: SpellCardProps) {
  return (
    <motion.button
      type="button"
      whileHover={{ y: -6 }}
      whileTap={{ scale: 0.98 }}
      onClick={() => onCast?.(spell)}
      className="group relative w-full overflow-hidden rounded-sm border border-white/10 bg-[#0c0a10] p-6 text-left transition-colors duration-500 hover:border-[#c9a45c]/40"
    >
      <div className="absolute -right-12 -top-12 h-32 w-32 rounded-full bg-[#9b5de5]/10 blur-3xl transition-all duration-700 group-hover:bg-[#9b5de5]/20" />

      <div className="relative">
        <div className="mb-6 flex items-center justify-between">
          <span className="flex h-10 w-10 items-center justify-center rounded-full border border-[#c9a45c]/20 text-[#c9a45c]">
            <Sparkles size={16} />
          </span>

          <span className="font-cinzel text-[8px] uppercase tracking-[0.25em] text-white/30">
            {spell.type}
          </span>
        </div>

        <h3 className="font-cinzel text-xl text-white transition-colors group-hover:text-[#e6c985]">
          {spell.name}
        </h3>

        <p className="mt-1 text-sm italic text-[#c9a45c]/60">
          {spell.pronunciation}
        </p>

        <p className="mt-5 text-base leading-relaxed text-white/45">
          {spell.description}
        </p>

        <div className="mt-6 border-t border-white/5 pt-4">
          <p className="font-cinzel text-[8px] uppercase tracking-[0.2em] text-white/25">
            Effect
          </p>
          <p className="mt-1 text-sm text-white/55">{spell.effect}</p>
        </div>
      </div>
    </motion.button>
  );
}
