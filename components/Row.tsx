"use client";
import { useRef } from "react";
import Link from "next/link";
import type { Project } from "@/lib/projects";

function Poster({ p }: { p: Project }) {
  if (p.poster) {
    return (
      // eslint-disable-next-line @next/next/no-img-element
      <img src={p.poster} alt={p.posterAlt} loading="lazy" className="h-full w-full object-cover object-top" />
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

export function Card({ p }: { p: Project }) {
  return (
    <Link
      href={`/work/${p.slug}`}
      className="group relative w-[260px] shrink-0 snap-start overflow-hidden rounded-lg bg-panel ring-1 ring-line transition duration-300 hover:z-10 hover:scale-[1.04] hover:ring-accent/70 focus-visible:outline focus-visible:outline-2 focus-visible:outline-accent sm:w-[300px]"
    >
      <div className={`relative aspect-video overflow-hidden bg-gradient-to-br ${p.gradient}`}>
        <Poster p={p} />
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
        <span className="absolute left-3 top-3 rounded bg-black/70 px-2 py-0.5 text-[10px] font-bold uppercase tracking-widest text-red-400">
          {p.category}
        </span>
      </div>
      <div className="p-4">
        <h3 className="font-extrabold leading-snug">{p.title}</h3>
        <p className="mt-1 line-clamp-2 text-sm text-muted">{p.tagline}</p>
        <p className="mt-3 text-xs text-neutral-500">
          {p.year} · {p.role}
        </p>
        <p className="mt-2 text-xs font-bold text-accent opacity-0 transition group-hover:opacity-100">
          Lihat detail →
        </p>
      </div>
    </Link>
  );
}

export default function Row({ title, items }: { title: string; items: Project[] }) {
  const ref = useRef<HTMLDivElement>(null);
  const scroll = (dir: number) => ref.current?.scrollBy({ left: dir * 640, behavior: "smooth" });
  return (
    <section className="relative mt-10">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-5">
        <h2 className="text-xl font-extrabold sm:text-2xl">{title}</h2>
        <div className="hidden gap-2 sm:flex">
          <button aria-label={`Geser ${title} ke kiri`} onClick={() => scroll(-1)} className="rounded-full bg-white/10 px-3 py-1.5 text-sm transition hover:bg-accent">‹</button>
          <button aria-label={`Geser ${title} ke kanan`} onClick={() => scroll(1)} className="rounded-full bg-white/10 px-3 py-1.5 text-sm transition hover:bg-accent">›</button>
        </div>
      </div>
      <div ref={ref} className="no-scrollbar mt-4 flex snap-x gap-4 overflow-x-auto px-5 pb-2 lg:justify-center">
        {items.map((p) => (
          <Card key={p.slug} p={p} />
        ))}
      </div>
    </section>
  );
}
