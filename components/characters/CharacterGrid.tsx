"use client";

import { motion } from "motion/react";
import CharacterCard, { Character } from "./CharacterCard";

interface CharacterGridProps {
  characters: Character[];
}

export default function CharacterGrid({ characters }: CharacterGridProps) {
  return (
    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
      {characters.map((character, index) => (
        <CharacterCard
          key={character.name}
          character={character}
          index={index}
        />
      ))}

      {characters.length === 0 && (
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="col-span-full py-20 text-center text-white/30"
        >
          No characters found.
        </motion.p>
      )}
    </div>
  );
}
