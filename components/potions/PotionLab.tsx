"use client";

import { useMemo, useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import Ingredient, { IngredientData } from "./Ingredient";

interface PotionLabProps {
  ingredients: IngredientData[];
}

export default function PotionLab({ ingredients }: PotionLabProps) {
  const [selected, setSelected] = useState<IngredientData[]>([]);
  const [brewed, setBrewed] = useState(false);

  const potionName = useMemo(() => {
    if (selected.length === 0) return "Unknown Potion";
    if (selected.length === 1) return "Awakening Elixir";
    if (selected.length === 2) return "Moonlit Draught";
    return "Felix-inspired Elixir";
  }, [selected]);

  const toggleIngredient = (ingredient: IngredientData) => {
    setBrewed(false);

    setSelected((current) => {
      const exists = current.some((item) => item.id === ingredient.id);

      if (exists) {
        return current.filter((item) => item.id !== ingredient.id);
      }

      if (current.length >= 3) {
        return current;
      }

      return [...current, ingredient];
    });
  };

  const brew = () => {
    if (selected.length > 0) {
      setBrewed(true);
    }
  };

  return (
    <div className="grid gap-8 lg:grid-cols-[1fr_320px]">
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
        {ingredients.map((ingredient) => (
          <Ingredient
            key={ingredient.id}
            ingredient={ingredient}
            selected={selected.some((item) => item.id === ingredient.id)}
            onSelect={toggleIngredient}
          />
        ))}
      </div>

      <div className="relative overflow-hidden rounded-sm border border-[#c9a45c]/20 bg-[#0b0910] p-7">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(122,74,156,0.12),transparent_65%)]" />

        <div className="relative flex min-h-95 flex-col items-center justify-center text-center">
          <motion.div
            animate={{
              y: [0, -8, 0],
              rotate: selected.length ? [-2, 2, -2] : 0,
            }}
            transition={{
              duration: 3,
              repeat: Infinity,
            }}
            className="relative mb-8 text-7xl"
          >
            🧪
            <div className="absolute -inset-8 -z-10 rounded-full bg-[#9b5de5]/10 blur-3xl" />
          </motion.div>

          <p className="font-cinzel text-[8px] uppercase tracking-[0.3em] text-[#c9a45c]">
            Potion Lab
          </p>

          <h3 className="mt-3 font-cinzel text-xl text-white">
            {brewed ? potionName : "Choose Ingredients"}
          </h3>

          <p className="mt-3 max-w-xs text-sm leading-relaxed text-white/35">
            Select up to three ingredients and discover what magic they create.
          </p>

          <button
            type="button"
            onClick={brew}
            disabled={selected.length === 0}
            className="mt-7 rounded-full border border-[#c9a45c]/40 px-6 py-3 font-cinzel text-[9px] uppercase tracking-[0.2em] text-[#e6c985] transition hover:border-[#e6c985] hover:bg-[#c9a45c]/10 disabled:cursor-not-allowed disabled:opacity-30"
          >
            Brew Potion
          </button>

          <AnimatePresence>
            {brewed && (
              <motion.p
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="mt-5 text-sm text-[#c9a45c]/70"
              >
                The potion has been successfully brewed.
              </motion.p>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
