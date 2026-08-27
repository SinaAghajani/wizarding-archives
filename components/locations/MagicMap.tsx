"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { MapPin, X } from "lucide-react";
import LocationCard, { Location } from "./LocationCard";

interface MagicMapProps {
  locations: Location[];
}

export default function MagicMap({ locations }: MagicMapProps) {
  const [selected, setSelected] = useState<Location | null>(null);

  return (
    <div className="relative overflow-hidden rounded-sm border border-white/10 bg-[#0a080d]">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(102,65,135,0.12),transparent_65%)]" />

      <div className="relative min-h-150">
        <div className="absolute inset-0 opacity-20">
          <div className="absolute left-1/2 top-1/2 h-px w-[80%] -translate-x-1/2 rotate-25 bg-[#c9a45c]" />
          <div className="absolute left-1/2 top-1/2 h-px w-[80%] -translate-x-1/2 rotate-[-18deg] bg-[#c9a45c]" />
          <div className="absolute left-1/2 top-1/2 h-[80%] w-px -translate-y-1/2 rotate-15 bg-[#c9a45c]" />
        </div>

        {locations.map((location, index) => {
          const positions = [
            { left: "25%", top: "28%" },
            { left: "68%", top: "24%" },
            { left: "50%", top: "58%" },
            { left: "28%", top: "72%" },
            { left: "76%", top: "68%" },
            { left: "50%", top: "20%" },
          ];

          const position = positions[index % positions.length];

          return (
            <motion.button
              key={location.name}
              type="button"
              whileHover={{ scale: 1.2 }}
              onClick={() => setSelected(location)}
              className="absolute -translate-x-1/2 -translate-y-1/2"
              style={position}
            >
              <span className="absolute inset-0 animate-ping rounded-full bg-[#c9a45c]/20" />
              <span className="relative flex h-10 w-10 items-center justify-center rounded-full border border-[#c9a45c]/50 bg-[#0b0910]/80 text-[#e6c985] backdrop-blur-md">
                <MapPin size={15} />
              </span>
              <span className="mt-2 block whitespace-nowrap font-cinzel text-[8px] uppercase tracking-[0.15em] text-white/50">
                {location.name}
              </span>
            </motion.button>
          );
        })}

        <div className="absolute bottom-6 left-6">
          <p className="font-cinzel text-[8px] uppercase tracking-[0.35em] text-[#c9a45c]">
            The Wizarding World
          </p>
          <h3 className="mt-2 font-cinzel text-2xl text-white">Magical Map</h3>
        </div>
      </div>

      <AnimatePresence>
        {selected && (
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 30 }}
            className="absolute bottom-5 right-5 top-5 w-[min(360px,calc(100%-40px))] overflow-hidden rounded-sm border border-white/10 bg-[#0b0910]/95 shadow-2xl backdrop-blur-xl"
          >
            <button
              type="button"
              onClick={() => setSelected(null)}
              className="absolute right-4 top-4 z-10 flex h-9 w-9 items-center justify-center rounded-full border border-white/10 bg-black/30 text-white/60 transition hover:text-white"
            >
              <X size={15} />
            </button>

            <LocationCard location={selected} />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
