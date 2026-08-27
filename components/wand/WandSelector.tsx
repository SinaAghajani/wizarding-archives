"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import MagicTrail from "./MagicTrail";

const woods = ["Elder", "Oak", "Ash", "Holly", "Yew"];
const cores = ["Phoenix Feather", "Dragon Heartstring", "Unicorn Hair"];

export default function WandSelector() {
  const [wood, setWood] = useState("Elder");
  const [core, setCore] = useState("Phoenix Feather");

  return (
    <section className="relative overflow-hidden rounded-sm border border-white/10 bg-[#09070d]">
      <MagicTrail />

      <div className="relative z-10 grid min-h-162.5 items-center gap-12 p-8 lg:grid-cols-2 lg:p-16">
        <div>
          <p className="font-cinzel text-[9px] uppercase tracking-[0.4em] text-[#c9a45c]">
            The Wandmaker's Chamber
          </p>

          <h2 className="mt-5 font-cinzel text-4xl text-white sm:text-5xl">
            Choose Your Wand
          </h2>

          <p className="mt-5 max-w-lg text-lg leading-relaxed text-white/45">
            Every wand has its own character. Discover the combination that
            feels uniquely yours.
          </p>

          <div className="mt-10">
            <p className="mb-4 font-cinzel text-[8px] uppercase tracking-[0.25em] text-white/35">
              Wood
            </p>

            <div className="flex flex-wrap gap-2">
              {woods.map((item) => (
                <button
                  key={item}
                  type="button"
                  onClick={() => setWood(item)}
                  className={`rounded-full border px-4 py-2 text-sm transition ${
                    wood === item
                      ? "border-[#c9a45c]/60 bg-[#c9a45c]/10 text-[#e6c985]"
                      : "border-white/10 text-white/40 hover:border-white/20"
                  }`}
                >
                  {item}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-8">
            <p className="mb-4 font-cinzel text-[8px] uppercase tracking-[0.25em] text-white/35">
              Core
            </p>

            <div className="flex flex-wrap gap-2">
              {cores.map((item) => (
                <button
                  key={item}
                  type="button"
                  onClick={() => setCore(item)}
                  className={`rounded-full border px-4 py-2 text-sm transition ${
                    core === item
                      ? "border-[#c9a45c]/60 bg-[#c9a45c]/10 text-[#e6c985]"
                      : "border-white/10 text-white/40 hover:border-white/20"
                  }`}
                >
                  {item}
                </button>
              ))}
            </div>
          </div>
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={`${wood}-${core}`}
            initial={{ opacity: 0, scale: 0.9, rotate: -5 }}
            animate={{ opacity: 1, scale: 1, rotate: 0 }}
            transition={{ duration: 0.6 }}
            className="relative flex min-h-90 flex-col items-center justify-center"
          >
            <div className="absolute h-56 w-56 rounded-full bg-[#c9a45c]/10 blur-[100px]" />

            <motion.div
              animate={{ rotate: [0, 2, -2, 0] }}
              transition={{ duration: 5, repeat: Infinity }}
              className="relative"
            >
              <div className="h-4 w-64 rotate-[-25deg] rounded-full bg-linear-to-r from-[#1b1009] via-[#74502d] to-[#c39a58] shadow-[0_0_25px_rgba(201,164,92,0.25)]" />
              <div className="absolute -right-3 -top-1 h-6 w-6 rotate-[-25deg] rounded-full border border-[#c9a45c]/50 bg-[#21150d]" />
            </motion.div>

            <div className="mt-14 text-center">
              <p className="font-cinzel text-[8px] uppercase tracking-[0.3em] text-[#c9a45c]">
                Your Wand
              </p>

              <h3 className="mt-3 font-cinzel text-2xl text-[#e6c985]">
                {wood} Wood
              </h3>

              <p className="mt-2 text-white/45">{core}</p>

              <p className="mt-1 text-sm text-white/25">
                11¾ inches · Slightly yielding
              </p>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
