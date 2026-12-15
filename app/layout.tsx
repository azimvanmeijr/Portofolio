import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Khuluqin Azhim — Portofolio",
  description:
    "Portofolio Khuluqin Azhim, mahasiswa D4 Teknologi Rekayasa Internet SV UGM: IoT, infrastruktur jaringan, backend, dan UI/UX.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="id">
      <body className="font-sans antialiased">
        <header className="fixed inset-x-0 top-0 z-50 bg-gradient-to-b from-black/90 to-transparent">
          <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-4">
            <a href="/" className="text-lg font-black tracking-wide">
              KHULUQIN<span className="text-accent">.</span>
            </a>
            <nav className="flex gap-5 text-sm text-neutral-300">
              <a className="hover:text-white" href="/#proyek">Proyek</a>
              <a className="hidden hover:text-white sm:inline" href="/#skills">Skills</a>
              <a className="hidden hover:text-white sm:inline" href="/#experience">Experience</a>
              <a className="hover:text-white" href="/#kontak">Kontak</a>
            </nav>
          </div>
        </header>
        {children}
        <footer id="kontak" className="border-t border-line bg-black">
          <div className="mx-auto max-w-6xl px-5 py-14">
            <p className="text-xs font-bold uppercase tracking-[0.25em] text-accent">Kontak</p>
            <h2 className="mt-3 text-3xl font-black sm:text-4xl">Mari bicara.</h2>
            <p className="mt-3 max-w-xl text-muted">
              Terbuka untuk magang dan kolaborasi di bidang IoT, network, dan backend.
            </p>
            <div className="mt-6 flex flex-wrap gap-3 text-sm">
              <a className="rounded bg-accent px-5 py-2.5 font-bold text-white transition hover:bg-[#f6121d]" href="https://wa.me/6285290763230">
                WhatsApp
              </a>
              <a className="rounded bg-white/10 px-5 py-2.5 font-bold transition hover:bg-white/20" href="mailto:luqinazhim0823@gmail.com">
                luqinazhim0823@gmail.com
              </a>
              <a className="rounded bg-white/10 px-5 py-2.5 font-bold transition hover:bg-white/20" href="https://www.linkedin.com/in/khuluqinazhim">
                LinkedIn
              </a>
            </div>
            <p className="mt-10 text-xs text-neutral-500">
              © 2026 Khuluqin Azhim · D4 Teknologi Rekayasa Internet, Sekolah Vokasi Universitas Gadjah Mada
            </p>
          </div>
        </footer>
      </body>
    </html>
  );
}
