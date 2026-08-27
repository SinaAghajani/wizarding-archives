"use client";

import { motion } from "motion/react";

export interface IngredientData {
  id: string;
  name: string;
  icon: string;
  description: string;
}

interface IngredientProps {
  ingredient: IngredientData;
  selected?: boolean;
  onSelect?: (ingredient: IngredientData) => void;
}

export default function Ingredient({
  ingredient,
  selected = false,
  onSelect,
}: IngredientProps) {
  return (
    <motion.button
      type="button"
      whileHover={{ y: -5 }}
      whileTap={{ scale: 0.96 }}
      onClick={() => onSelect?.(ingredient)}
      className={`group relative overflow-hidden rounded-sm border p-5 text-center transition-all duration-500 ${
        selected
          ? "border-[#c9a45c]/70 bg-[#c9a45c]/10"
          : "border-white/10 bg-[#0c0a10] hover:border-[#c9a45c]/30"
      }`}
    >
      <div className="text-4xl transition-transform duration-500 group-hover:scale-110">
        {ingredient.icon}
      </div>

      <h3 className="mt-4 font-cinzel text-sm text-white">{ingredient.name}</h3>

      <p className="mt-2 text-xs leading-relaxed text-white/35">
        {ingredient.description}
      </p>
    </motion.button>
  );
}
