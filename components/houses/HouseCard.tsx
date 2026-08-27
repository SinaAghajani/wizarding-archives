"use client";

import { motion } from "motion/react";
import { ArrowUpRight } from "lucide-react";

export interface House {
  name: string;
  founder: string;
  traits: string[];
  image: string;
  color: string;
}

interface HouseCardProps {
  house: House;
  index?: number;
}

export default function HouseCard({ house, index = 0 }: HouseCardProps) {
  return (
    <motion.article
      initial={{ opacity: 0, scale: 0.94 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.7, delay: index * 0.1 }}
      whileHover={{ y: -10 }}
      className="group relative min-h-105 overflow-hidden rounded-sm border border-white/10 bg-[#0b0910]"
    >
      <div
        className="absolute inset-0 bg-cover bg-center opacity-45 transition-all duration-1000 group-hover:scale-110 group-hover:opacity-65"
        style={{ backgroundImage: `url("${house.image}")` }}
      />

      <div
        className="absolute inset-0 opacity-20"
        style={{
          background: `radial-gradient(circle at center, ${house.color}, transparent 65%)`,
        }}
      />

      <div className="absolute inset-0 bg-linear-to-t from-[#07060a] via-[#07060a]/50 to-transparent" />

      <div className="relative flex h-full flex-col justify-end p-7">
        <div className="mb-5 flex items-center justify-between">
          <span
            className="h-px w-12"
            style={{ backgroundColor: house.color }}
          />

          <span className="font-cinzel text-[8px] uppercase tracking-[0.25em] text-white/40">
            House
          </span>
        </div>

        <h3
          className="font-cinzel text-4xl transition-colors duration-500"
          style={{ color: house.color }}
        >
          {house.name}
        </h3>

        <p className="mt-2 font-cormorant text-lg text-white/45">
          Founded by {house.founder}
        </p>

        <div className="mt-5 flex flex-wrap gap-2">
          {house.traits.map((trait) => (
            <span
              key={trait}
              className="rounded-full border border-white/10 bg-black/20 px-3 py-1 text-xs text-white/50 backdrop-blur-sm"
            >
              {trait}
            </span>
          ))}
        </div>

        <motion.div
          whileHover={{ rotate: 45 }}
          className="absolute right-6 top-6 flex h-10 w-10 items-center justify-center rounded-full border border-white/10 text-white/50 transition-colors group-hover:border-white/30 group-hover:text-white"
        >
          <ArrowUpRight size={16} />
        </motion.div>
      </div>
    </motion.article>
  );
}
