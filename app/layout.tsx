import type { Metadata } from "next";
import "./globals.css";
import Nav from "@/components/Nav";

export const metadata: Metadata = {
  title: "Khuluqin Azhim — Portofolio",
  description:
    "Portofolio Khuluqin Azhim, mahasiswa D4 Teknologi Rekayasa Internet SV UGM: IoT, infrastruktur jaringan, backend, dan UI/UX.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="id">
      <body className="font-sans antialiased">
        <Nav />
        {children}
        <footer id="kontak" className="scroll-mt-16 bg-[#0b0b0f]">
          <div className="px-[4%] py-16">
            <p className="text-xl font-black uppercase tracking-tight text-accent">Khuluqin</p>
            <p className="mt-4 max-w-xl text-sm leading-relaxed text-neutral-400">
              Terbuka untuk magang dan kolaborasi di bidang IoT, network, dan backend.
              Semua proyek di katalog ini dikerjakan selama kuliah di D4 Teknologi
              Rekayasa Internet, Sekolah Vokasi Universitas Gadjah Mada.
            </p>
            <div className="mt-8 grid max-w-2xl grid-cols-2 gap-x-8 gap-y-3 text-sm text-neutral-400 underline decoration-neutral-700 underline-offset-4 sm:grid-cols-3">
              <a className="hover:text-white" href="https://wa.me/6285290763230">WhatsApp</a>
              <a className="hover:text-white" href="mailto:luqinazhim0823@gmail.com">Email</a>
              <a className="hover:text-white" href="https://www.linkedin.com/in/khuluqinazhim">LinkedIn</a>
              <a className="hover:text-white" href="/#proyek">Proyek</a>
              <a className="hover:text-white" href="/#skills">Skills</a>
              <a className="hover:text-white" href="/#experience">Experience</a>
            </div>
            <p className="mt-12 text-xs text-neutral-600">
              © 2026 Khuluqin Azhim · D4 Teknologi Rekayasa Internet, Sekolah Vokasi Universitas Gadjah Mada
            </p>
          </div>
        </footer>
      </body>
    </html>
  );
}
