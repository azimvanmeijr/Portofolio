"use client";
import { useCallback, useEffect, useRef, useState } from "react";
import type { GalleryItem } from "@/lib/projects";

/** Galeri dokumentasi baris katalog + lightbox in-page (next/prev/Esc/backdrop). */
export default function Gallery({ items }: { items: GalleryItem[] }) {
  const [open, setOpen] = useState<number | null>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const lastFocus = useRef<HTMLElement | null>(null);

  const close = useCallback(() => {
    setOpen(null);
    lastFocus.current?.focus();
  }, []);
  const step = useCallback(
    (dir: number) => setOpen((i) => (i === null ? i : (i + dir + items.length) % items.length)),
    [items.length]
  );

  useEffect(() => {
    if (open === null) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
      if (e.key === "ArrowRight") step(1);
      if (e.key === "ArrowLeft") step(-1);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKey);
    };
  }, [open, close, step]);

  return (
    <>
      <div className="no-scrollbar mt-4 flex snap-x items-start gap-3 overflow-x-auto px-[4%] pb-2">
        {items.map((g, i) => (
          <figure key={g.src} className="w-[300px] shrink-0 snap-start sm:w-[420px]">
            <button
              type="button"
              onClick={(e) => {
                lastFocus.current = e.currentTarget;
                setOpen(i);
              }}
              aria-label={`Perbesar dokumentasi: ${g.caption}`}
              className="group block w-full overflow-hidden rounded-md bg-[#181818] text-left transition duration-300 hover:scale-[1.02] hover:shadow-2xl hover:shadow-black/70 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={g.src}
                alt={g.caption}
                loading="lazy"
                className={`w-full object-cover object-top transition duration-500 group-hover:scale-[1.03] ${g.tall ? "aspect-[4/5]" : "aspect-video"}`}
              />
            </button>
            <figcaption className="mt-2 text-sm text-neutral-500">{g.caption} Klik untuk memperbesar ↗</figcaption>
          </figure>
        ))}
      </div>

      {open !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`Dokumentasi ${open + 1} dari ${items.length}`}
          className="fixed inset-0 z-[70] flex flex-col items-center justify-center bg-black/90 p-4 backdrop-blur-sm"
          onClick={close}
        >
          <button
            ref={closeRef}
            type="button"
            onClick={close}
            aria-label="Tutup"
            className="absolute right-4 top-4 flex h-11 w-11 items-center justify-center rounded-full bg-white/10 text-xl text-white transition hover:bg-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
          >
            ✕
          </button>
          <p className="absolute left-4 top-5 text-sm font-bold text-neutral-300">
            {open + 1} / {items.length}
          </p>
          <div className="flex max-h-full w-full items-center justify-center gap-2 sm:gap-4" onClick={(e) => e.stopPropagation()}>
            {items.length > 1 && (
              <button
                type="button"
                onClick={() => step(-1)}
                aria-label="Dokumentasi sebelumnya"
                className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-white/10 text-2xl text-white transition hover:bg-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
              >
                ‹
              </button>
            )}
            <figure className="min-w-0 text-center">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={items[open].src}
                alt={items[open].caption}
                className="mx-auto max-h-[78svh] w-auto max-w-full rounded-md object-contain shadow-2xl shadow-black"
              />
              <figcaption className="mx-auto mt-3 max-w-2xl text-sm leading-relaxed text-neutral-300">
                {items[open].caption}
              </figcaption>
            </figure>
            {items.length > 1 && (
              <button
                type="button"
                onClick={() => step(1)}
                aria-label="Dokumentasi berikutnya"
                className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-white/10 text-2xl text-white transition hover:bg-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
              >
                ›
              </button>
            )}
          </div>
        </div>
      )}
    </>
  );
}
