export default function Footer() {
  return (
    <footer className="border-t border-white/5 bg-[#050408]">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-6 py-8 text-center sm:flex-row sm:text-left">
        <p className="font-cinzel text-[9px] uppercase tracking-[0.3em] text-white/35">
          The Wizarding Archives
        </p>

        <p className="text-sm text-white/30">
          An interactive journey into the magical world.
        </p>

        <p className="font-cinzel text-[9px] uppercase tracking-[0.2em] text-[#c9a45c]/50">
          Magic Never Fades
        </p>
      </div>
    </footer>
  );
}
