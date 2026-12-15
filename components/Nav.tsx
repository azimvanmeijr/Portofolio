"use client";
import { useEffect, useState } from "react";

const LINKS = [
  { label: "Beranda", href: "/" },
  { label: "Proyek", href: "/#proyek" },
  { label: "Skills", href: "/#skills" },
  { label: "Experience", href: "/#experience" },
  { label: "Kontak", href: "/#kontak" },
];

export default function Nav() {
  const [solid, setSolid] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setSolid(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-colors duration-500 ${
        solid || open ? "bg-[#0b0b0f] shadow-lg shadow-black/60" : "bg-gradient-to-b from-black/80 to-transparent"
      }`}
    >
      <div className="flex items-center gap-4 px-[4%] py-3.5 sm:gap-8">
        <a href="/" className="shrink-0 text-xl font-black uppercase tracking-tight text-accent transition hover:brightness-125 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white sm:text-2xl">
          Khuluqin
        </a>
        <nav aria-label="Utama" className="hidden items-center gap-5 text-[13px] text-neutral-200 md:flex">
          {LINKS.map((l, i) => (
            <a
              key={l.href}
              href={l.href}
              className={`${i === 0 ? "font-bold text-white" : ""} transition hover:text-neutral-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white`}
            >
              {l.label}
            </a>
          ))}
        </nav>
        <div className="ml-auto flex items-center gap-3 text-[13px] sm:gap-4">
          <a
            href="https://www.linkedin.com/in/khuluqinazhim"
            className="hidden font-bold text-neutral-200 transition hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white sm:inline"
          >
            LinkedIn
          </a>
          <a
            href="https://wa.me/6285290763230"
            aria-label="Hubungi via WhatsApp"
            className="flex h-8 w-8 items-center justify-center rounded bg-accent text-sm font-black text-white transition hover:scale-105 hover:bg-[#f6121d] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
          >
            K
          </a>
          <button
            type="button"
            aria-label={open ? "Tutup menu" : "Buka menu"}
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
            className="flex h-9 w-9 items-center justify-center rounded text-xl text-white transition hover:bg-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white md:hidden"
          >
            {open ? "✕" : "☰"}
          </button>
        </div>
      </div>
      {open && (
        <nav aria-label="Menu mobile" className="border-t border-neutral-800 px-[4%] py-2 md:hidden">
          {LINKS.map((l) => (
            <a
              key={l.href}
              href={l.href}
              onClick={() => setOpen(false)}
              className="block rounded px-2 py-3 text-[15px] font-bold text-neutral-100 transition hover:bg-white/5 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
            >
              {l.label}
            </a>
          ))}
          <a
            href="https://www.linkedin.com/in/khuluqinazhim"
            onClick={() => setOpen(false)}
            className="block rounded px-2 py-3 text-[15px] font-bold text-neutral-100 transition hover:bg-white/5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
          >
            LinkedIn
          </a>
        </nav>
      )}
    </header>
  );
}
