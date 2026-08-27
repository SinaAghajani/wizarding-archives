"use client";

import { motion } from "motion/react";
import HeroTitle from "./HeroTitle";
import EnterButton from "./EnterButton";

export default function Hero() {
  return (
    <section className="relative flex min-h-screen items-center justify-center overflow-hidden bg-[#07060a]">
      <div className="absolute inset-0">
        <motion.div
          initial={{ scale: 1.08, opacity: 0 }}
          animate={{ scale: 1, opacity: 0.65 }}
          transition={{ duration: 2.5, ease: "easeOut" }}
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{
            backgroundImage: "url('/images/backgrounds/hogwarts.jpg')",
          }}
        />

        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(55,31,75,0.2),rgba(7,6,10,0.88)_75%)]" />

        <div className="absolute inset-0 bg-linear-to-b from-[#07060a]/80 via-transparent to-[#07060a]" />

        <div className="absolute inset-0 bg-linear-to-r from-[#07060a]/30 via-transparent to-[#07060a]/30" />
      </div>

      <motion.div
        initial={{ opacity: 0, scale: 0.5 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 2, delay: 0.3 }}
        className="pointer-events-none absolute left-[8%] top-[20%] h-48 w-48 rounded-full bg-[#9b5de5]/10 blur-[110px]"
      />

      <motion.div
        initial={{ opacity: 0, scale: 0.5 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 2, delay: 0.7 }}
        className="pointer-events-none absolute bottom-[15%] right-[8%] h-64 w-64 rounded-full bg-[#c9a45c]/10 blur-[130px]"
      />

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 2, delay: 1 }}
        className="pointer-events-none absolute left-1/2 top-1/2 h-125 w-125 -translate-x-1/2 -translate-y-1/2 rounded-full border border-[#c9a45c]/5"
      />

      <div className="relative z-10 mx-auto flex max-w-5xl flex-col items-center px-6 text-center">
        <motion.p
          initial={{ opacity: 0, y: 20, letterSpacing: "0.2em" }}
          animate={{ opacity: 1, y: 0, letterSpacing: "0.55em" }}
          transition={{ duration: 1.2, delay: 0.4 }}
          className="mb-7 font-cinzel text-[9px] uppercase text-[#c9a45c] sm:text-xs"
        >
          Welcome to the
        </motion.p>

        <HeroTitle />

        <motion.p
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 1.2 }}
          className="mx-auto mt-7 max-w-xl font-cormorant text-xl leading-relaxed text-white/55 sm:text-2xl"
        >
          Discover the magic, the legends, and the secrets hidden within the
          wizarding world.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 25, scale: 0.9 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{
            duration: 1,
            delay: 1.6,
            ease: [0.16, 1, 0.3, 1],
          }}
          className="mt-10"
        >
          <EnterButton />
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0, scaleY: 0 }}
        animate={{ opacity: 1, scaleY: 1 }}
        transition={{ duration: 1.5, delay: 2 }}
        className="absolute bottom-8 left-1/2 h-16 w-px origin-top -translate-x-1/2 bg-linear-to-b from-[#c9a45c] to-transparent"
      />

      <motion.span
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 2.2 }}
        className="absolute bottom-8 left-1/2 translate-x-3 font-cinzel text-[7px] uppercase tracking-[0.4em] text-white/30"
      >
        Explore
      </motion.span>

      <div className="pointer-events-none absolute bottom-0 left-0 right-0 h-32 bg-linear-to-t from-[#07060a] to-transparent" />
    </section>
  );
}
