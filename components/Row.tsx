"use client";
import { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import type { Project } from "@/lib/projects";

export function Poster({ p, className = "" }: { p: Project; className?: string }) {
  if (p.poster) {
    return (
      // eslint-disable-next-line @next/next/no-img-element
      <img src={p.poster} alt={p.posterAlt} loading="lazy" className={`h-full w-full object-cover object-top ${className}`} />
    );
  }
  // Ilustrasi diagram untuk proyek tanpa dokumentasi foto
  return (
    <div className="flex h-full w-full flex-col items-center justify-center gap-2 bg-[#0e1622] p-4 text-center">
      <div className="flex items-center gap-2 font-mono text-[11px] text-sky-300">
        <span className="rounded border border-sky-800 bg-sky-950 px-2 py-1">Linux Host</span>
        <span aria-hidden>→</span>
        <span className="rounded border border-sky-800 bg-sky-950 px-2 py-1">FastAPI</span>
        <span aria-hidden>→</span>
        <span className="rounded border border-sky-800 bg-sky-950 px-2 py-1">Docker</span>
      </div>
      <p className="text-[11px] text-neutral-500">Ilustrasi arsitektur backend</p>
    </div>
  );
}

/** Kartu katalog landscape: thumbnail 16:9, judul overlay, panel info muncul saat hover/focus. */
export function Card({ p }: { p: Project }) {
  return (
    <Link
      href={`/work/${p.slug}`}
      className="group relative block w-[240px] shrink-0 snap-start rounded-md outline-none focus-visible:ring-2 focus-visible:ring-white sm:w-[280px]"
    >
      <div className="relative overflow-hidden rounded-md bg-[#181818] transition duration-300 group-hover:z-30 group-hover:scale-[1.07] group-hover:shadow-2xl group-hover:shadow-black/80 group-focus-visible:z-30 group-focus-visible:scale-[1.07]">
        <div className={`relative aspect-video overflow-hidden bg-gradient-to-br ${p.gradient}`}>
          <Poster p={p} />
          <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/10 to-transparent" />
          <span className="absolute left-2.5 top-2.5 rounded-sm bg-accent px-1.5 py-0.5 text-[10px] font-black uppercase tracking-wider text-white">
            {p.category.split("·")[0].trim()}
          </span>
          <h3 className="absolute inset-x-3 bottom-2.5 text-[15px] font-extrabold leading-tight drop-shadow">
            {p.title}
          </h3>
        </div>
        {/* Panel info ala kartu katalog — muncul saat hover/focus, klik tetap membuka detail */}
        <div className="max-h-0 overflow-hidden opacity-0 transition-all delay-0 duration-300 group-hover:delay-300 group-hover:max-h-60 group-hover:opacity-100 group-focus-visible:max-h-60 group-focus-visible:opacity-100">
          <div className="p-3.5">
            <div className="flex items-center gap-2">
              <span className="flex h-8 w-8 items-center justify-center rounded-full bg-white text-[11px] text-black" aria-hidden>▶</span>
              <span className="flex h-8 w-8 items-center justify-center rounded-full border-2 border-neutral-500 text-[11px] text-neutral-300" aria-hidden>+</span>
              <span className="ml-auto flex h-8 w-8 items-center justify-center rounded-full border-2 border-neutral-500 text-[11px] text-neutral-300" aria-hidden>⌄</span>
            </div>
            <p className="mt-2.5 text-xs font-bold text-emerald-400">
              {p.year} <span className="ml-1 font-normal text-neutral-400">{p.period}</span>
            </p>
            <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-neutral-300">{p.tagline}</p>
            <p className="mt-1.5 text-[11px] text-neutral-400">Peran: {p.role}</p>
            <div className="mt-2 flex flex-wrap gap-1">
              {p.stack.slice(0, 4).map((s) => (
                <span key={s} className="rounded-full border border-neutral-700 px-2 py-0.5 text-[10px] text-neutral-300">{s}</span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </Link>
  );
}

function RowShell({ title, children }: { title: string; children: React.ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const [canLeft, setCanLeft] = useState(false);
  const [canRight, setCanRight] = useState(false);
  const [progress, setProgress] = useState(0);
  const drag = useRef<{ x: number; sl: number; moved: boolean } | null>(null);

  const update = useCallback(() => {
    const el = ref.current;
    if (!el) return;
    const max = el.scrollWidth - el.clientWidth;
    setCanLeft(el.scrollLeft > 4);
    setCanRight(el.scrollLeft < max - 4);
    setProgress(max > 4 ? el.scrollLeft / max : 0);
  }, []);

  useEffect(() => {
    update();
    const el = ref.current;
    if (!el) return;
    el.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      el.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, [update]);

  const scroll = (dir: number) => {
    const el = ref.current;
    if (!el) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    el.scrollBy({ left: dir * el.clientWidth * 0.8, behavior: reduced ? "auto" : "smooth" });
  };

  const chevron = (dir: number, show: boolean) => (
    <button
      type="button"
      aria-label={`Geser ${title} ke ${dir < 0 ? "kiri" : "kanan"}`}
      aria-hidden={!show}
      tabIndex={show ? 0 : -1}
      onClick={() => scroll(dir)}
      className={`absolute ${dir < 0 ? "left-0 rounded-r" : "right-0 rounded-l"} top-1/2 z-40 hidden h-24 w-10 -translate-y-1/2 items-center justify-center bg-black/50 text-2xl text-white transition hover:bg-black/85 hover:text-3xl focus-visible:opacity-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white sm:flex ${
        show ? "pointer-events-auto opacity-0 group-hover/row:opacity-100" : "pointer-events-none opacity-0"
      }`}
    >
      {dir < 0 ? "‹" : "›"}
    </button>
  );

  return (
    <section className="group/row relative">
      <div className="flex items-baseline gap-3 px-[4%]">
        <h2 className="text-base font-bold text-neutral-100 sm:text-xl">{title}</h2>
        <span aria-hidden className="text-xs font-bold text-sky-400 opacity-0 transition group-hover/row:opacity-100">
          Jelajahi semua ›
        </span>
        {(canLeft || canRight) && (
          <span aria-hidden className="ml-auto hidden h-1 w-24 overflow-hidden rounded-full bg-neutral-800 sm:block">
            <span
              className="block h-full rounded-full bg-accent transition-[width] duration-300"
              style={{ width: `${Math.max(12, progress * 100)}%` }}
            />
          </span>
        )}
      </div>
      <div className="relative">
        <div
          ref={ref}
          onPointerDown={(e) => {
            if (e.pointerType !== "mouse") return;
            drag.current = { x: e.clientX, sl: ref.current?.scrollLeft ?? 0, moved: false };
          }}
          onPointerMove={(e) => {
            const d = drag.current;
            const el = ref.current;
            if (!d || !el || e.pointerType !== "mouse" || e.buttons !== 1) return;
            const dx = e.clientX - d.x;
            if (Math.abs(dx) > 6) d.moved = true;
            if (d.moved) el.scrollLeft = d.sl - dx;
          }}
          onPointerUp={() => setTimeout(() => (drag.current = null), 0)}
          onClickCapture={(e) => {
            if (drag.current?.moved) {
              e.preventDefault();
              e.stopPropagation();
              drag.current = null;
            }
          }}
          className="no-scrollbar -my-5 flex cursor-grab snap-x items-start gap-2 overflow-x-auto px-[4%] py-10 active:cursor-grabbing"
        >
          {children}
        </div>
        {chevron(-1, canLeft)}
        {chevron(1, canRight)}
      </div>
    </section>
  );
}

export default function Row({ title, items }: { title: string; items: Project[] }) {
  return (
    <RowShell title={title}>
      {items.map((p) => (
        <Card key={p.slug} p={p} />
      ))}
    </RowShell>
  );
}

/** Baris Top 5 dengan angka outline raksasa di belakang kartu. */
export function TopRow({ title, items }: { title: string; items: Project[] }) {
  return (
    <RowShell title={title}>
      {items.map((p, i) => (
        <div key={p.slug} className="flex shrink-0 snap-start items-end">
          <span aria-hidden className="top-num -mr-4 select-none pl-3 text-[150px] font-black leading-[0.75] sm:text-[190px]">
            {i + 1}
          </span>
          <div className="relative z-10 pb-1">
            <Card p={p} />
          </div>
        </div>
      ))}
    </RowShell>
  );
}
