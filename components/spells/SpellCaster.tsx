"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Sparkles } from "lucide-react";
import SpellCard, { Spell } from "./SpellCard";

interface SpellCasterProps {
  spells: Spell[];
}

export default function SpellCaster({ spells }: SpellCasterProps) {
  const [selectedSpell, setSelectedSpell] = useState<Spell | null>(null);

  const castSpell = (spell: Spell) => {
    setSelectedSpell(spell);

    window.setTimeout(() => {
      setSelectedSpell(null);
    }, 1800);
  };

  return (
    <div className="relative">
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
        {spells.map((spell) => (
          <SpellCard key={spell.name} spell={spell} onCast={castSpell} />
        ))}
      </div>

      <AnimatePresence>
        {selectedSpell && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="pointer-events-none fixed inset-0 z-80 flex items-center justify-center bg-[#09070d]/40 backdrop-blur-[2px]"
          >
            <motion.div
              initial={{ scale: 0.3, opacity: 0 }}
              animate={{ scale: [0.3, 1.15, 1], opacity: [0, 1, 1] }}
              exit={{ scale: 1.5, opacity: 0 }}
              transition={{ duration: 0.8 }}
              className="relative text-center"
            >
              <div className="absolute inset-0 -z-10 rounded-full bg-[#c9a45c]/20 blur-[80px]" />

              <Sparkles size={50} className="mx-auto mb-5 text-[#e6c985]" />

              <p className="font-cinzel text-4xl tracking-wider text-[#e6c985]">
                {selectedSpell.name}
              </p>

              <p className="mt-3 font-cormorant text-lg italic text-white/60">
                {selectedSpell.effect}
              </p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
