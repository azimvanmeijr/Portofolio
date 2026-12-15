import Row, { TopRow } from "@/components/Row";
import Reveal from "@/components/Reveal";
import { projects, skills } from "@/lib/projects";

const bySlug = (slug: string) => projects.find((p) => p.slug === slug)!;

export default function Home() {
  const pilihan = projects.slice(0, 3);
  const iot = [bySlug("smart-refinery-monitoring"), bySlug("sop-sapi"), bySlug("automatic-room-light-controller")];
  const backend = [bySlug("nimbusops"), bySlug("smart-refinery-monitoring"), bySlug("sop-sapi")];

  return (
    <main>
      {/* Billboard hero full-viewport */}
      <section className="relative h-[92svh] min-h-[560px] overflow-hidden">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/docs/smart-refinery-dokumentasi.webp"
          alt=""
          className="absolute inset-0 h-full w-full object-cover object-[center_62%]"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black/90 via-black/45 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0b0b0f] via-transparent to-black/40" />

        <div className="absolute bottom-[23%] left-[4%] max-w-xl pr-6">
          <p className="rise flex items-center gap-2 text-xs font-black uppercase tracking-[0.35em] text-neutral-200">
            <span className="text-accent">K</span> Portofolio
          </p>
          <h1 className="rise rise-1 mt-3 text-5xl font-black leading-[1.02] tracking-tight drop-shadow-lg sm:text-7xl">
            Khuluqin Azhim
          </h1>
          <p className="rise rise-2 mt-4 flex flex-wrap items-center gap-x-3 gap-y-1 text-sm font-bold text-neutral-100">
            <span className="text-emerald-400">IPK 3,64/4,00</span>
            <span>2024–sekarang</span>
            <span className="rounded border border-neutral-400 px-1.5 py-0.5 text-[11px]">D4 TRI SV UGM</span>
            <span className="font-normal text-neutral-300">IoT · Network · Backend</span>
          </p>
          <p className="rise rise-2 mt-3 max-w-lg text-[15px] leading-relaxed text-neutral-100 drop-shadow sm:text-base">
            Mahasiswa Teknologi Rekayasa Internet yang membangun sistem IoT dan
            infrastruktur jaringan — dari sensor ESP32 dan dashboard monitoring
            real-time sampai backend FastAPI dan pengelolaan Docker.
          </p>
          <div className="rise rise-3 mt-6 flex flex-wrap gap-3">
            <a
              href="#proyek"
              className="flex items-center gap-2 rounded bg-white px-6 py-2.5 text-base font-bold text-black transition hover:bg-white/75"
            >
              <span aria-hidden>▶</span> Lihat Proyek
            </a>
            <a
              href="#tentang"
              className="flex items-center gap-2 rounded bg-neutral-500/50 px-6 py-2.5 text-base font-bold text-white backdrop-blur transition hover:bg-neutral-500/35"
            >
              <span aria-hidden>ⓘ</span> Info Selengkapnya
            </a>
          </div>
        </div>

        <div className="absolute bottom-[24%] right-0 hidden border-l-[3px] border-white bg-black/40 py-1.5 pl-3 pr-10 text-sm text-neutral-100 sm:block">
          IoT · Network · Cyber Security
        </div>
      </section>

      {/* Baris katalog overlap naik ke hero */}
      <div id="proyek" className="relative z-10 -mt-24 scroll-mt-24 space-y-2 sm:-mt-28">
        <Row title="Proyek Pilihan" items={pilihan} />
        <TopRow title="Top 5 Proyek" items={projects} />
        <Row title="IoT & Embedded" items={iot} />
        <Row title="Backend & Network" items={backend} />
        <Row title="Semua Proyek" items={projects} />
      </div>

      {/* Info selengkapnya / tentang */}
      <Reveal><section id="tentang" className="scroll-mt-24 px-[4%] pt-14">
        <h2 className="text-base font-bold sm:text-xl">Info Selengkapnya</h2>
        <div className="mt-4 grid gap-8 lg:grid-cols-[2fr_1fr]">
          <div className="max-w-3xl space-y-4 leading-relaxed text-neutral-200">
            <p>
              Mahasiswa Teknologi Rekayasa Internet Sekolah Vokasi UGM yang ahli dalam
              infrastruktur jaringan (Cisco, MikroTik), operasional Virtual Machine, dan
              Cyber Security, serta perancangan desain dengan Figma dan Canva.
            </p>
            <p className="text-neutral-400">
              Memiliki kepemimpinan yang kuat melalui berbagai peran strategis di
              organisasi dan kepanitiaan, dengan fokus pada efisiensi operasional,
              manajemen risiko, dan komunikasi publik. Proyek-proyek di katalog ini
              adalah karya selama kuliah, dari semester 2 sampai semester 5.
            </p>
          </div>
          <dl className="space-y-3 text-sm">
            <div>
              <dt className="inline text-neutral-500">Fokus: </dt>
              <dd className="inline text-neutral-200">IoT, infrastruktur jaringan, backend, UI/UX</dd>
            </div>
            <div>
              <dt className="inline text-neutral-500">Program studi: </dt>
              <dd className="inline text-neutral-200">D4 Teknologi Rekayasa Internet, SV UGM (sejak Agustus 2024)</dd>
            </div>
            <div>
              <dt className="inline text-neutral-500">IPK: </dt>
              <dd className="inline text-neutral-200">3,64/4,00</dd>
            </div>
            <div>
              <dt className="inline text-neutral-500">Kontak: </dt>
              <dd className="inline text-neutral-200">
                <a className="underline decoration-neutral-600 underline-offset-4 hover:text-white" href="https://wa.me/6285290763230">
                  WhatsApp
                </a>{" "}
                ·{" "}
                <a className="underline decoration-neutral-600 underline-offset-4 hover:text-white" href="https://www.linkedin.com/in/khuluqinazhim">
                  LinkedIn
                </a>
              </dd>
            </div>
          </dl>
        </div>
      </section>

      </Reveal>

      {/* Skills sebagai baris chip */}
      <Reveal><section id="skills" className="scroll-mt-24 pt-14">
        <h2 className="px-[4%] text-base font-bold sm:text-xl">Skills</h2>
        <div className="mt-2 space-y-5 pt-3">
          {skills.map((s) => (
            <div key={s.group}>
              <h3 className="px-[4%] text-sm font-bold text-neutral-300">{s.group}</h3>
              <div className="no-scrollbar mt-2.5 flex gap-2 overflow-x-auto px-[4%] pb-1">
                {s.items.map((i) => (
                  <span
                    key={i}
                    className="shrink-0 rounded-md bg-[#1f1f1f] px-4 py-2.5 text-sm font-bold text-neutral-100 ring-1 ring-neutral-800 transition hover:bg-[#2a2a2a]"
                  >
                    {i}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      </Reveal>

      {/* Experience sebagai kartu lebar katalog */}
      <Reveal><section id="experience" className="scroll-mt-24 px-[4%] pb-20 pt-14">
        <h2 className="text-base font-bold sm:text-xl">Experience</h2>
        <article className="group mt-4 flex max-w-3xl gap-0 overflow-hidden rounded-md bg-[#181818] transition duration-300 hover:scale-[1.01] hover:shadow-2xl hover:shadow-black/70">
          <div className="relative hidden w-56 shrink-0 bg-gradient-to-br from-[#3a0d12] to-[#141419] sm:block">
            <div className="absolute inset-0 flex items-center justify-center p-4 text-center">
              <p className="text-lg font-black leading-tight">
                Pionir
                <br />
                Permadani
                <span className="mt-1 block text-xs font-bold uppercase tracking-widest text-red-400">2026</span>
              </p>
            </div>
          </div>
          <div className="p-5 sm:p-6">
            <p className="text-xs font-bold text-emerald-400">
              Mar – Aug 2026 <span className="ml-1 font-normal text-neutral-400">Orientasi mahasiswa baru SV UGM</span>
            </p>
            <h3 className="mt-1.5 text-lg font-extrabold">Pionir Permadani 2026</h3>
            <p className="mt-0.5 text-sm font-bold text-neutral-300">Sub Koordinator Divisi Acara Selebrasi</p>
            <p className="mt-2.5 text-sm leading-relaxed text-neutral-400">
              Mengonsep dan mengeksekusi integrasi fitur Web Interaktif &amp; Augmented
              Reality untuk meningkatkan keterlibatan ribuan mahasiswa baru, memimpin
              operasional pertunjukan Drama Musikal selebrasi sebagai produser, serta
              merancang desain visual formasi massal dan petunjuk teknis atribut peserta.
            </p>
          </div>
        </article>
      </section></Reveal>
    </main>
  );
}
