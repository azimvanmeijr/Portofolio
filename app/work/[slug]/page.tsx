import Link from "next/link";
import { notFound } from "next/navigation";
import { projects } from "@/lib/projects";

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const p = projects.find((x) => x.slug === slug);
  return { title: p ? `${p.title} — Khuluqin Azhim` : "Proyek — Khuluqin Azhim", description: p?.summary };
}

function Section({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <section className="grid gap-3 border-t border-line py-8 sm:grid-cols-[180px_1fr]">
      <h2 className="font-mono text-xs font-bold uppercase tracking-[0.2em] text-red-400">({label})</h2>
      <div className="leading-relaxed text-neutral-300">{children}</div>
    </section>
  );
}

export default async function WorkDetail({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const idx = projects.findIndex((x) => x.slug === slug);
  if (idx === -1) notFound();
  const p = projects[idx];
  const next = projects[(idx + 1) % projects.length];

  return (
    <main>
      <section className="relative overflow-hidden">
        {p.poster && (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={p.poster} alt="" className="absolute inset-0 h-full w-full object-cover object-top opacity-25" />
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/70 to-black/50" />
        <div className="relative mx-auto max-w-6xl px-5 pb-14 pt-32">
          <Link href="/#proyek" className="font-mono text-xs uppercase tracking-widest text-neutral-400 hover:text-white">
            ← Proyek / {p.title}
          </Link>
          <p className="mt-8 text-xs font-bold uppercase tracking-[0.3em] text-accent">{p.category}</p>
          <h1 className="mt-3 max-w-3xl text-4xl font-black leading-tight sm:text-6xl">{p.title}</h1>
          <p className="mt-4 max-w-2xl text-lg text-neutral-300">{p.summary}</p>
          <dl className="mt-8 grid grid-cols-2 gap-5 text-sm sm:grid-cols-4">
            <div><dt className="text-neutral-500">Periode</dt><dd className="mt-1 font-bold">{p.period}</dd></div>
            <div><dt className="text-neutral-500">Kategori</dt><dd className="mt-1 font-bold">{p.category}</dd></div>
            <div><dt className="text-neutral-500">Peran</dt><dd className="mt-1 font-bold">{p.role}</dd></div>
            <div><dt className="text-neutral-500">Stack</dt><dd className="mt-1 font-bold">{p.stack.join(" · ")}</dd></div>
          </dl>
        </div>
      </section>

      <div className="mx-auto max-w-6xl px-5 pb-4">
        <Section label="Masalah">
          <p>{p.problem}</p>
        </Section>
        <Section label="Yang saya kerjakan">
          <ul className="list-disc space-y-2 pl-5">
            {p.contribution.map((c) => (
              <li key={c}>{c}</li>
            ))}
          </ul>
        </Section>
        <Section label="Cara kerja">
          <ol className="space-y-3">
            {p.how.map((h, i) => (
              <li key={h} className="flex gap-3">
                <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-accent text-xs font-black text-white">
                  {i + 1}
                </span>
                <span>{h}</span>
              </li>
            ))}
          </ol>
        </Section>

        {p.gallery.length > 0 ? (
          <Section label="Dokumentasi">
            <div className="grid gap-5 sm:grid-cols-2">
              {p.gallery.map((g) => (
                <figure key={g.src} className={p.gallery.length === 1 ? "sm:col-span-2" : ""}>
                  <a href={g.src} target="_blank" rel="noreferrer" className="block overflow-hidden rounded-lg ring-1 ring-line transition hover:ring-accent/70">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={g.src}
                      alt={g.caption}
                      loading="lazy"
                      className={`w-full object-cover object-top ${g.tall ? "max-h-[560px]" : "aspect-video"}`}
                    />
                  </a>
                  <figcaption className="mt-2 text-sm text-neutral-500">{g.caption} Klik untuk memperbesar ↗</figcaption>
                </figure>
              ))}
            </div>
          </Section>
        ) : (
          <Section label="Dokumentasi">
            <div className="flex flex-col items-center gap-3 rounded-lg bg-[#0e1622] p-10 text-center ring-1 ring-line">
              <div className="flex flex-wrap items-center justify-center gap-2 font-mono text-xs text-sky-300">
                <span className="rounded border border-sky-800 bg-sky-950 px-3 py-1.5">Linux Host · telemetry</span>
                <span aria-hidden>→</span>
                <span className="rounded border border-sky-800 bg-sky-950 px-3 py-1.5">FastAPI REST API</span>
                <span aria-hidden>→</span>
                <span className="rounded border border-sky-800 bg-sky-950 px-3 py-1.5">SQLAlchemy · SQLite</span>
                <span aria-hidden>·</span>
                <span className="rounded border border-sky-800 bg-sky-950 px-3 py-1.5">Docker lifecycle</span>
              </div>
              <p className="text-sm text-neutral-500">
                Ilustrasi arsitektur backend — proyek ini tidak memiliki dokumentasi foto.
              </p>
            </div>
          </Section>
        )}

        <Section label="Hasil">
          <p>{p.result}</p>
        </Section>
      </div>

      <Link href={`/work/${next.slug}`} className="group block border-t border-line bg-black">
        <div className="mx-auto max-w-6xl px-5 py-14">
          <p className="font-mono text-xs uppercase tracking-[0.25em] text-neutral-500">Proyek berikutnya</p>
          <p className="mt-2 text-3xl font-black transition group-hover:text-accent sm:text-5xl">
            {next.title} →
          </p>
        </div>
      </Link>
    </main>
  );
}
