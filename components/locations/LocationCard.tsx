"use client";

import { motion } from "motion/react";
import { MapPin } from "lucide-react";

export interface Location {
  name: string;
  category: string;
  description: string;
  image: string;
}

interface LocationCardProps {
  location: Location;
  index?: number;
}

export default function LocationCard({
  location,
  index = 0,
}: LocationCardProps) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.7, delay: index * 0.08 }}
      whileHover={{ y: -5 }}
      className="group relative min-h-85 overflow-hidden rounded-sm border border-white/10"
    >
      <div
        className="absolute inset-0 bg-cover bg-center transition-transform duration-1000 group-hover:scale-110"
        style={{ backgroundImage: `url("${location.image}")` }}
      />

      <div className="absolute inset-0 bg-linear-to-t from-[#07060a] via-[#07060a]/30 to-transparent" />

      <div className="absolute bottom-0 p-6">
        <div className="mb-3 flex items-center gap-2 text-[#c9a45c]">
          <MapPin size={13} />
          <span className="font-cinzel text-[8px] uppercase tracking-[0.25em]">
            {location.category}
          </span>
        </div>

        <h3 className="font-cinzel text-2xl text-white">{location.name}</h3>

        <p className="mt-2 max-w-md text-base leading-relaxed text-white/50">
          {location.description}
        </p>
      </div>
    </motion.article>
  );
}
