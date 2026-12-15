import Row from "@/components/Row";
import { projects, skills } from "@/lib/projects";

export default function Home() {
  return (
    <main>
      {/* Hero sinematik */}
      <section className="relative overflow-hidden">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/docs/smart-refinery-dokumentasi.webp"
          alt=""
          className="absolute inset-0 h-full w-full object-cover object-[center_30%] opacity-30"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-ink via-ink/80 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-t from-ink via-transparent to-black/60" />
        <div className="relative mx-auto max-w-6xl px-5 pb-24 pt-36 sm:pt-44">
          <p className="rise text-xs font-bold uppercase tracking-[0.3em] text-accent">
            D4 Teknologi Rekayasa Internet — Sekolah Vokasi UGM
          </p>
          <h1 className="rise rise-1 mt-4 text-5xl font-black leading-[0.95] tracking-tight sm:text-7xl">
            KHULUQIN
            <br />
            AZHIM
          </h1>
          <p className="rise rise-2 mt-5 max-w-xl text-base leading-relaxed text-neutral-300 sm:text-lg">
            Membangun sistem IoT dan infrastruktur jaringan — dari sensor ESP32 dan
            dashboard monitoring real-time sampai backend FastAPI dan pengelolaan Docker.
          </p>
          <div className="rise rise-3 mt-7 flex flex-wrap gap-3">
            <a href="#proyek" className="rounded bg-accent px-6 py-3 font-bold text-white transition hover:bg-[#f6121d]">
              ▶ Lihat Proyek
            </a>
            <a href="https://wa.me/6285290763230" className="rounded bg-white/15 px-6 py-3 font-bold backdrop-blur transition hover:bg-white/25">
              Hubungi Saya
            </a>
          </div>
          <p className="mt-8 font-mono text-xs text-neutral-400">
            IPK 3,64/4,00 · IoT · Network · Cyber Security · Backend
          </p>
        </div>
      </section>

      {/* About */}
      <section className="mx-auto max-w-6xl px-5 pt-4">
        <div className="grid gap-6 rounded-xl bg-panel p-6 ring-1 ring-line sm:grid-cols-[1fr_auto] sm:p-8">
          <div>
            <h2 className="text-lg font-extrabold">Tentang saya</h2>
            <p className="mt-2 max-w-2xl leading-relaxed text-neutral-300">
              Mahasiswa Teknologi Rekayasa Internet Sekolah Vokasi UGM yang ahli dalam
              infrastruktur jaringan (Cisco, MikroTik), operasional Virtual Machine, dan
              Cyber Security, serta perancangan desain dengan Figma dan Canva. Memiliki
              kepemimpinan yang kuat melalui berbagai peran strategis di organisasi dan
              kepanitiaan, dengan fokus pada efisiensi operasional, manajemen risiko, dan
              komunikasi publik.
            </p>
          </div>
          <dl className="grid grid-cols-2 gap-x-8 gap-y-3 text-sm sm:grid-cols-1">
            <div><dt className="text-neutral-500">Program studi</dt><dd className="font-bold">D4 TRI, SV UGM</dd></div>
            <div><dt className="text-neutral-500">Sejak</dt><dd className="font-bold">Agustus 2024</dd></div>
            <div><dt className="text-neutral-500">IPK</dt><dd className="font-bold">3,64/4,00</dd></div>
          </dl>
        </div>
      </section>

      {/* Deretan proyek */}
      <div id="proyek" className="scroll-mt-20">
        <Row title="Proyek Pilihan" items={projects.slice(0, 3)} />
        <Row title="Semua Proyek" items={projects} />
      </div>

      {/* Skills */}
      <section id="skills" className="mx-auto max-w-6xl scroll-mt-20 px-5 pt-16">
        <h2 className="text-xl font-extrabold sm:text-2xl">Skills</h2>
        <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {skills.map((s) => (
            <div key={s.group} className="rounded-xl bg-panel p-5 ring-1 ring-line transition hover:ring-accent/60">
              <h3 className="text-sm font-bold uppercase tracking-wider text-red-400">{s.group}</h3>
              <ul className="mt-3 space-y-1.5 text-sm text-neutral-300">
                {s.items.map((i) => (
                  <li key={i}>{i}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      {/* Experience */}
      <section id="experience" className="mx-auto max-w-6xl scroll-mt-20 px-5 pb-20 pt-16">
        <h2 className="text-xl font-extrabold sm:text-2xl">Experience</h2>
        <article className="mt-5 rounded-xl bg-panel p-6 ring-1 ring-line sm:p-8">
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <h3 className="text-lg font-extrabold">Pionir Permadani 2026</h3>
            <p className="font-mono text-xs text-neutral-500">Mar – Aug 2026</p>
          </div>
          <p className="mt-1 font-bold text-red-400">Sub Koordinator Divisi Acara Selebrasi</p>
          <p className="mt-3 max-w-3xl leading-relaxed text-neutral-300">
            Rangkaian orientasi resmi mahasiswa baru Sekolah Vokasi UGM. Mengonsep dan
            mengeksekusi integrasi fitur Web Interaktif &amp; Augmented Reality untuk
            meningkatkan keterlibatan ribuan mahasiswa baru, memimpin operasional
            pertunjukan Drama Musikal selebrasi sebagai produser, serta merancang desain
            visual formasi massal dan petunjuk teknis atribut peserta.
          </p>
        </article>
      </section>
    </main>
  );
}
