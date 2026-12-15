import Link from "next/link";
import { notFound } from "next/navigation";
import { projects } from "@/lib/projects";
import { Poster } from "@/components/Row";
import Gallery from "@/components/Gallery";

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const p = projects.find((x) => x.slug === slug);
  return { title: p ? `${p.title} — Khuluqin Azhim` : "Proyek — Khuluqin Azhim", description: p?.summary };
}

function Block({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="mt-10">
      <h2 className="text-lg font-bold text-neutral-100">{title}</h2>
      <div className="mt-3 leading-relaxed text-neutral-300">{children}</div>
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
      {/* Backdrop besar ala halaman detail film */}
      <section className="relative h-[86svh] min-h-[520px] overflow-hidden">
        {p.poster ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={p.poster} alt="" className="absolute inset-0 h-full w-full object-cover object-top brightness-[0.6]" />
        ) : (
          <div className="absolute inset-0 bg-[#0e1622]" />
        )}
        <div className="absolute inset-0 bg-gradient-to-r from-black/90 via-black/45 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0b0b0f] via-transparent to-black/40" />

        <div className="absolute bottom-[16%] left-[4%] max-w-2xl pr-6">
          <p className="flex items-center gap-2 text-xs font-black uppercase tracking-[0.35em] text-neutral-200">
            <span className="text-accent">K</span> {p.category}
          </p>
          <h1 className="mt-3 text-4xl font-black leading-[1.05] tracking-tight drop-shadow-lg sm:text-6xl">
            {p.title}
          </h1>
          <p className="mt-4 flex flex-wrap items-center gap-x-3 gap-y-1 text-sm font-bold text-neutral-100">
            <span className="text-emerald-400">{p.year}</span>
            <span>{p.period}</span>
            <span className="rounded border border-neutral-400 px-1.5 py-0.5 text-[11px]">{p.role}</span>
          </p>
          <p className="mt-3 max-w-xl text-[15px] leading-relaxed text-neutral-100 drop-shadow sm:text-base">
            {p.summary}
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <a
              href="#dokumentasi"
              className="flex items-center gap-2 rounded bg-white px-6 py-2.5 text-base font-bold text-black transition hover:bg-white/75"
            >
              <span aria-hidden>▶</span> Lihat Dokumentasi
            </a>
            <Link
              href="/#proyek"
              className="flex items-center gap-2 rounded bg-neutral-500/50 px-6 py-2.5 text-base font-bold text-white backdrop-blur transition hover:bg-neutral-500/35"
            >
              <span aria-hidden>ⓘ</span> Semua Proyek
            </Link>
          </div>
        </div>
      </section>

      {/* Sinopsis + meta samping */}
      <div className="relative z-10 -mt-24 grid gap-10 px-[4%] lg:grid-cols-[2fr_1fr]">
        <div className="max-w-3xl">
          <Block title="Masalah">
            <p>{p.problem}</p>
          </Block>
          <Block title="Yang saya kerjakan">
            <ul className="list-disc space-y-2 pl-5">
              {p.contribution.map((c) => (
                <li key={c}>{c}</li>
              ))}
            </ul>
          </Block>
          <Block title="Cara kerja">
            <ol className="space-y-3">
              {p.how.map((h, i) => (
                <li key={h} className="flex gap-3">
                  <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-white text-xs font-black text-black">
                    {i + 1}
                  </span>
                  <span>{h}</span>
                </li>
              ))}
            </ol>
          </Block>
          <Block title="Hasil">
            <p>{p.result}</p>
          </Block>
        </div>

        <aside className="space-y-4 pt-10 text-sm lg:pt-20">
          <p>
            <span className="text-neutral-500">Peran: </span>
            <span className="text-neutral-200">{p.role}</span>
          </p>
          <p>
            <span className="text-neutral-500">Kategori: </span>
            <span className="text-neutral-200">{p.category}</span>
          </p>
          <p>
            <span className="text-neutral-500">Periode: </span>
            <span className="text-neutral-200">{p.period}</span>
          </p>
          <div>
            <p className="text-neutral-500">Stack:</p>
            <div className="mt-2 flex flex-wrap gap-1.5">
              {p.stack.map((s) => (
                <span key={s} className="rounded-full border border-neutral-700 px-2.5 py-1 text-xs text-neutral-200">
                  {s}
                </span>
              ))}
            </div>
          </div>
        </aside>
      </div>

      {/* Dokumentasi sebagai baris katalog */}
      <section id="dokumentasi" className="scroll-mt-24 pt-14">
        <h2 className="px-[4%] text-base font-bold sm:text-xl">Dokumentasi</h2>
        {p.gallery.length > 0 ? (
          <Gallery items={p.gallery} />
        ) : (
          <div className="mx-[4%] mt-4 flex max-w-3xl flex-col items-center gap-3 rounded-md bg-[#0e1622] p-10 text-center">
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
        )}
      </section>

      {/* Proyek berikutnya sebagai banner katalog */}
      <section className="px-[4%] pb-20 pt-14">
        <h2 className="text-base font-bold sm:text-xl">Proyek Berikutnya</h2>
        <Link
          href={`/work/${next.slug}`}
          className="group relative mt-4 block max-w-3xl overflow-hidden rounded-md bg-[#181818] transition duration-300 hover:scale-[1.01] hover:shadow-2xl hover:shadow-black/70"
        >
          <div className={`relative aspect-[21/9] bg-gradient-to-br ${next.gradient}`}>
            <Poster p={next} />
            <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent" />
            <div className="absolute inset-x-5 bottom-4">
              <p className="text-[11px] font-black uppercase tracking-widest text-red-400">{next.category}</p>
              <p className="mt-1 flex items-center gap-3 text-2xl font-black sm:text-3xl">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-white text-sm text-black" aria-hidden>
                  ▶
                </span>
                {next.title}
              </p>
              <p className="mt-1 line-clamp-1 text-sm text-neutral-300">{next.tagline}</p>
            </div>
          </div>
        </Link>
      </section>
    </main>
  );
}
