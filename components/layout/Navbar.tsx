"use client";

import { Menu, X } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";

const links = [
  { label: "Characters", href: "/characters" },
  { label: "Houses", href: "/houses" },
  { label: "Spells", href: "/spells" },
  { label: "Locations", href: "/locations" },
  { label: "Archives", href: "/archives" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      <div className="mx-auto flex h-24 max-w-7xl items-center justify-between px-6 lg:px-10">
        <Link
          href="/"
          className="group relative flex items-center gap-3"
          onClick={() => setOpen(false)}
        >
          <span className="font-cinzel text-2xl tracking-[0.2em] text-[#e6c985] transition duration-500 group-hover:text-white">
            WA
          </span>
          <span className="hidden text-[10px] uppercase tracking-[0.35em] text-white/50 sm:block">
            Wizarding Archives
          </span>
        </Link>

        <nav className="hidden items-center gap-8 lg:flex">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="group relative font-cinzel text-[10px] uppercase tracking-[0.2em] text-white/65 transition duration-300 hover:text-[#e6c985]"
            >
              {link.label}
              <span className="absolute -bottom-2 left-1/2 h-px w-0 -translate-x-1/2 bg-[#c9a45c] transition-all duration-300 group-hover:w-full" />
            </Link>
          ))}
        </nav>

        <button
          type="button"
          aria-label="Toggle menu"
          onClick={() => setOpen((value) => !value)}
          className="relative z-50 flex h-11 w-11 items-center justify-center rounded-full border border-white/10 bg-black/20 text-white/80 backdrop-blur-md transition hover:border-[#c9a45c]/40 hover:text-[#e6c985] lg:hidden"
        >
          {open ? <X size={19} /> : <Menu size={19} />}
        </button>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.35 }}
            className="absolute inset-x-4 top-20 rounded-2xl border border-white/10 bg-[#0b0910]/95 p-6 shadow-2xl backdrop-blur-xl lg:hidden"
          >
            <nav className="flex flex-col">
              {links.map((link, index) => (
                <motion.div
                  key={link.href}
                  initial={{ opacity: 0, x: -15 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.06 }}
                >
                  <Link
                    href={link.href}
                    onClick={() => setOpen(false)}
                    className="block border-b border-white/5 py-4 font-cinzel text-xs uppercase tracking-[0.2em] text-white/70 transition hover:text-[#e6c985]"
                  >
                    {link.label}
                  </Link>
                </motion.div>
              ))}
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
