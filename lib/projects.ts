export type GalleryItem = { src: string; caption: string; tall?: boolean };

export type Project = {
  slug: string;
  title: string;
  tagline: string;
  category: string;
  period: string;
  year: string;
  role: string;
  stack: string[];
  summary: string;
  problem: string;
  contribution: string[];
  how: string[];
  result: string;
  poster: string | null; // null = ilustrasi diagram
  posterAlt: string;
  gradient: string;
  gallery: GalleryItem[];
};

export const projects: Project[] = [
  {
    slug: "smart-refinery-monitoring",
    title: "Smart Refinery Monitoring",
    tagline: "Monitoring dan kendali aliran minyak secara real-time berbasis IoT",
    category: "IoT · Semester 4",
    period: "Apr – Jun 2026",
    year: "2026",
    role: "Hardware & System Integrator",
    stack: ["ESP32", "Sensor aliran", "Actuator / valve", "MQTT", "Node-RED", "InfluxDB", "Grafana"],
    summary:
      "Prototipe sistem IoT untuk memantau dan mengendalikan aliran minyak secara real-time, dari sensor di lapangan sampai dashboard Grafana.",
    problem:
      "Aliran pada proses refinery perlu dipantau terus-menerus, tapi pembacaan manual membuat perubahan kondisi terlambat diketahui dan kendali valve tidak bisa dilakukan dari jarak jauh.",
    contribution: [
      "Merakit dan mengintegrasikan prototipe perangkat keras: sensor aliran dan actuator/valve terhubung ke sistem monitoring.",
      "Menghubungkan perangkat ke dashboard Grafana untuk kontrol pembukaan dan penutupan saluran minyak, otomatis maupun jarak jauh.",
      "Melakukan pengujian sistem (system testing) dan kalibrasi perangkat keras agar transmisi data andal dan operasional stabil.",
    ],
    how: [
      "Sensor membaca kondisi aliran dan mengirim data lewat MQTT broker sesuai topic.",
      "Node-RED menerima, memvalidasi, dan mentransformasi data, lalu menulisnya ke InfluxDB sebagai database time series.",
      "Grafana mengambil data melalui query untuk dashboard real-time, visualisasi monitoring, dan alerting.",
      "Actuator/valve dikendalikan dari dashboard untuk membuka atau menutup saluran minyak.",
    ],
    result:
      "Sistem prototipe berjalan end-to-end: data sensor tampil di dashboard Grafana secara real-time dan valve dapat dikendalikan dari jarak jauh, setelah melewati pengujian dan kalibrasi perangkat.",
    poster: "/docs/smart-refinery-alur.webp",
    posterAlt: "Diagram alur data Smart Refinery: sensor, MQTT broker, Node-RED, InfluxDB, Grafana",
    gradient: "from-[#3a0d12] to-[#141419]",
    gallery: [
      { src: "/docs/smart-refinery-alur.webp", caption: "Alur data end-to-end: sensor → MQTT broker → Node-RED → InfluxDB & Hadoop → Grafana." },
      { src: "/docs/smart-refinery-dokumentasi.webp", caption: "Dokumentasi akhir tim bersama poster dan prototipe Smart Refinery Monitoring System.", tall: true },
    ],
  },
  {
    slug: "sop-sapi",
    title: "SOP-SAPI",
    tagline: "Otomatisasi pendinginan suhu kandang sapi terjadwal",
    category: "IoT · Semester 5",
    period: "Sep 2026 – sekarang",
    year: "2026",
    role: "Hardware & Software Developer",
    stack: ["ESP32", "RTC DS3231", "Relay 4-channel", "C++ · Arduino IDE", "Web dashboard"],
    summary:
      "Sistem otomasi kipas pendingin kandang sapi berbasis ESP32 dan RTC, menyala terjadwal tanpa bergantung ingatan pengelola kandang.",
    problem:
      "Suhu kandang yang tinggi membuat sapi perah mengalami heat stress yang menurunkan produksi susu dan kesehatan. Di kandang laktasi Fakultas Peternakan UGM, kipas masih dinyalakan manual sehingga pengelola terkadang lupa menghidupkannya pada jadwal tertentu.",
    contribution: [
      "Merancang dan mengintegrasikan perangkat keras: ESP32, modul RTC DS3231, dan relay 4-channel, termasuk perakitan dan pengawatan komponen.",
      "Mengembangkan program C++ melalui Arduino IDE untuk mengendalikan sistem secara otomatis.",
      "Mengimplementasikan logika penjadwalan dua kipas dan melakukan pengujian serta troubleshooting perangkat keras dan lunak.",
    ],
    how: [
      "RTC DS3231 menjadi acuan waktu yang akurat untuk jadwal aktivasi.",
      "ESP32 membaca jadwal dan mengaktifkan relay pada pukul 09.00, 12.00, 15.00, dan 18.00.",
      "Dua kipas menyala selama satu jam pada setiap siklus, lalu mati otomatis.",
      "Status kipas dapat dipantau dari jarak jauh melalui web dashboard, dengan kontrol manual yang tetap fleksibel.",
    ],
    result:
      "Pendinginan kandang berjalan terjadwal secara otomatis, mengurangi ketergantungan pada pengoperasian manual, dan status kipas terpantau dari jarak jauh.",
    poster: "/docs/sop-sapi-poster.webp",
    posterAlt: "Poster SOP-SAPI: latar belakang, cara kerja RTC, ESP32, relay, kipas, dan jadwal otomatis",
    gradient: "from-[#12303a] to-[#141419]",
    gallery: [
      { src: "/docs/sop-sapi-rangkaian.webp", caption: "Rangkaian perangkat SOP-SAPI terpasang di kandang.", tall: true },
      { src: "/docs/sop-sapi-poster.webp", caption: "Poster proyek: latar belakang, cara kerja, jadwal otomatis, dan web dashboard.", tall: true },
      { src: "/docs/sop-sapi-dokumentasi.webp", caption: "Dokumentasi akhir tim bersama banner SOP-SAPI.", tall: true },
    ],
  },
  {
    slug: "nimbusops",
    title: "NimbusOps",
    tagline: "Platform monitoring host Linux dan pengelolaan Docker",
    category: "Backend · Cloud",
    period: "Proyek Cloud Computing",
    year: "2026",
    role: "Backend Developer",
    stack: ["FastAPI", "REST API", "SQLAlchemy", "SQLite", "Docker", "Linux"],
    summary:
      "Backend platform monitoring host Linux: REST API untuk data host, telemetry, dan pengelolaan deployment aplikasi Docker.",
    problem:
      "Memantau banyak host Linux dan aplikasi Docker satu per satu lewat terminal itu lambat dan rawan terlewat; dibutuhkan satu platform dengan API terpusat yang aman.",
    contribution: [
      "Mengembangkan REST API menggunakan FastAPI untuk pengelolaan data host dan monitoring performa server.",
      "Mengimplementasikan pemrosesan dan penyimpanan data telemetry menggunakan SQLAlchemy dan SQLite.",
      "Mengembangkan logika backend untuk pengelolaan deployment dan siklus hidup aplikasi Docker.",
      "Mengimplementasikan autentikasi, otorisasi, dan validasi data untuk mendukung keamanan sistem.",
    ],
    how: [
      "Host mengirim data telemetry performa ke backend melalui REST API.",
      "FastAPI memvalidasi dan memproses data, lalu menyimpannya dengan SQLAlchemy ke SQLite.",
      "Operator mengelola deployment dan lifecycle aplikasi Docker lewat API yang sama.",
      "Akses dibatasi autentikasi dan otorisasi agar hanya pengguna berhak yang bisa mengubah sistem.",
    ],
    result:
      "Backend berfungsi sebagai pusat monitoring dan pengelolaan Docker dengan API terdokumentasi dan kontrol akses, siap dihubungkan ke dashboard frontend.",
    poster: null,
    posterAlt: "Ilustrasi diagram arsitektur NimbusOps",
    gradient: "from-[#12233a] to-[#141419]",
    gallery: [],
  },
  {
    slug: "automatic-room-light-controller",
    title: "Automatic Room Light Controller",
    tagline: "Otomatisasi lampu ruangan berbasis sensor PIR dan LDR",
    category: "Embedded · Semester 3",
    period: "Semester 3",
    year: "2025",
    role: "Hardware Design Engineer",
    stack: ["Arduino Uno", "Sensor PIR", "Sensor LDR", "Modul relay"],
    summary:
      "Sistem lampu ruangan otomatis yang menyala mengikuti kehadiran orang dan kondisi cahaya, dirancang dari spesifikasi komponen sampai integrasi rangkaian.",
    problem:
      "Lampu ruangan sering dibiarkan menyala saat ruangan kosong atau sudah terang, membuang energi. Otomatisasi berbasis gerak dan cahaya menyelesaikan keduanya sekaligus.",
    contribution: [
      "Merancang sistem otomatisasi lampu ruangan berbasis sensor PIR dan LDR.",
      "Menentukan spesifikasi dan kebutuhan komponen elektronika.",
      "Merancang konfigurasi rangkaian serta koneksi antarkomponen.",
      "Menyusun rancangan integrasi sensor dan mikrokontroler untuk sistem otomatisasi pencahayaan.",
    ],
    how: [
      "Sensor PIR mendeteksi gerakan sebagai tanda ruangan sedang dipakai.",
      "Sensor LDR membaca intensitas cahaya ruangan.",
      "Mikrokontroler memutuskan lampu perlu menyala berdasarkan kedua masukan tersebut.",
      "Modul relay menghubungkan keputusan mikrokontroler ke lampu.",
    ],
    result:
      "Prototipe rangkaian terbangun dan berfungsi: lampu merespons gerakan dan kondisi cahaya sesuai rancangan integrasi sensor dan mikrokontroler.",
    poster: "/docs/room-light-rangkaian.webp",
    posterAlt: "Rangkaian Automatic Room Light Controller: Arduino Uno, breadboard, relay, dan lampu",
    gradient: "from-[#2a2a12] to-[#141419]",
    gallery: [
      { src: "/docs/room-light-rangkaian.webp", caption: "Implementasi rangkaian: Arduino Uno, breadboard sensor, modul relay, dan lampu." },
    ],
  },
  {
    slug: "sistem-pendaftaran-rumah-sakit",
    title: "Sistem Pendaftaran Rumah Sakit",
    tagline: "Rancangan antarmuka pendaftaran pasien berbasis Figma",
    category: "UI/UX · Semester 2",
    period: "Semester 2",
    year: "2025",
    role: "UI/UX Designer",
    stack: ["Figma", "User flow", "Information architecture"],
    summary:
      "Rancangan antarmuka dan alur pengguna untuk pendaftaran pasien rumah sakit, dari registrasi akun sampai konfirmasi janji temu.",
    problem:
      "Pendaftaran pasien yang berbelit membuat antrean dan kebingungan; alur digitalnya harus terstruktur dari pendaftaran sampai penyelesaian janji temu.",
    contribution: [
      "Merancang tampilan antarmuka menggunakan Figma untuk fitur pendaftaran pasien, pemilihan layanan medis, pemilihan dokter, dan konfirmasi pendaftaran.",
      "Menyusun alur pengguna (user flow) untuk navigasi terstruktur dari pendaftaran pasien hingga penyelesaian janji temu.",
      "Mengorganisasi struktur informasi dan komponen antarmuka agar mudah dipahami dan dioperasikan pengguna.",
      "Berkolaborasi dengan tim beranggotakan empat orang menyelaraskan rancangan dengan kebutuhan dan fungsionalitas sistem.",
    ],
    how: [
      "Pengguna membuat akun dan masuk melalui layar registrasi dan login.",
      "Pasien memilih layanan medis dan dokter yang dituju.",
      "Data pendaftaran dikonfirmasi sebelum janji temu tersimpan.",
      "Halaman utama menampilkan ringkasan data terdaftar.",
    ],
    result:
      "Rancangan antarmuka dan user flow selesai sebagai prototipe Figma yang siap dikembangkan menjadi aplikasi, hasil kolaborasi tim empat orang.",
    poster: "/docs/rs-halaman-utama.webp",
    posterAlt: "Rancangan halaman utama aplikasi pendaftaran rumah sakit",
    gradient: "from-[#2a1230] to-[#141419]",
    gallery: [
      { src: "/docs/rs-registrasi.webp", caption: "Rancangan layar registrasi akun dari laporan proyek.", tall: true },
      { src: "/docs/rs-halaman-utama.webp", caption: "Rancangan halaman utama berisi daftar data terdaftar (data dummy).", tall: true },
    ],
  },
];

export const skills: { group: string; items: string[] }[] = [
  { group: "Network & Infrastructure", items: ["Cisco Packet Tracer", "MikroTik", "VM Operation", "Cyber Security"] },
  { group: "IoT & Embedded", items: ["ESP32", "Arduino", "Sensor & actuator", "Dashboard Grafana"] },
  { group: "Backend & Cloud", items: ["FastAPI", "REST API", "Docker", "SQLAlchemy · SQLite"] },
  { group: "Design & Leadership", items: ["Figma", "Canva", "Leadership", "Event Operations", "Risk Management", "Strategic Communication"] },
];
