export const SITE_URL = "https://gading20.github.io/Digital";

export const asset = (path: string) =>
  `${process.env.NODE_ENV === "production" ? "/Digital" : ""}${path}`;

export const site = {
  name: "QUBIX TECHNOLOGIES",
  short: "QUBIX",
  waNumber: "6287710341232",
  waDisplay: "0877 1034 1232",
  location: "Jakarta — Indonesia",
};

export function waLink(message: string) {
  return `https://wa.me/${site.waNumber}?text=${encodeURIComponent(message)}`;
}

export const defaultWaMessage =
  "Halo Qubix Technologies, saya ingin konsultasi jasa pembuatan website/aplikasi.";

export type Service = {
  slug: string;
  title: string;
  short: string;
  icon: string;
  summary: string;
  intro: string;
  problems: string[];
  deliverables: string[];
  stack: string[];
  timeline: string;
  startPrice: string;
};

export const services: Service[] = [
  {
    slug: "website",
    title: "Website & Web App",
    short: "Website",
    icon: "◌",
    summary: "Website profesional dan aplikasi web yang cepat, aman, dan mudah dikembangkan.",
    intro:
      "Website adalah etalase bisnis Anda. Kami membangun situs yang cepat dibuka, mudah ditemukan di Google, dan siap dikembangkan menjadi sistem yang lebih besar.",
    problems: [
      "Website lama lambat dan sulit diubah",
      "Calon klien ragu karena tampilan kurang profesional",
      "Tidak muncul di pencarian Google",
      "Data lead tercecer di WhatsApp dan spreadsheet",
    ],
    deliverables: [
      "Desain custom sesuai identitas brand",
      "Responsif di ponsel, tablet, dan desktop",
      "Optimasi kecepatan dan SEO dasar",
      "Form kontak langsung ke WhatsApp atau email",
      "Struktur konten yang mudah diperbarui",
    ],
    stack: ["Next.js", "React", "TypeScript", "Tailwind / CSS", "Vercel / GitHub Pages"],
    timeline: "7–21 hari kerja",
    startPrice: "Rp 3.500.000",
  },
  {
    slug: "mobile",
    title: "Aplikasi Mobile",
    short: "Mobile",
    icon: "◇",
    summary: "Pengalaman mobile yang intuitif untuk iOS dan Android, dari ide sampai rilis.",
    intro:
      "Aplikasi mobile mempercepat pekerjaan dan mendekatkan bisnis ke pelanggan. Kami membangun aplikasi yang ringan, stabil, dan siap dirilis ke store.",
    problems: [
      "Pelanggan sulit mengakses layanan lewat browser ponsel",
      "Proses bisnis masih manual di lapangan",
      "Butuh aplikasi internal untuk tim operasional",
      "Aplikasi lama tidak bisa diupdate lagi",
    ],
    deliverables: [
      "Satu basis kode untuk Android dan iOS",
      "Alur pengguna yang sederhana dan teruji",
      "Integrasi API dan notifikasi",
      "Persiapan build dan panduan rilis store",
      "Dokumentasi teknis dan serah terima",
    ],
    stack: ["React Native", "Expo", "TypeScript", "REST API", "Firebase"],
    timeline: "4–10 minggu",
    startPrice: "Rp 15.000.000",
  },
  {
    slug: "desktop",
    title: "Software Desktop",
    short: "Desktop",
    icon: "⌁",
    summary: "Sistem desktop yang stabil untuk membantu operasional bisnis berjalan lebih efisien.",
    intro:
      "Untuk operasional yang butuh kecepatan dan data lokal, aplikasi desktop masih pilihan tepat. Kami membangun sistem yang rapi, aman, dan mudah dipakai staf.",
    problems: [
      "Pencatatan masih di Excel dan rawan salah input",
      "Data antar cabang tidak tersinkron",
      "Butuh sistem kasir, stok, atau absensi khusus",
      "Aplikasi lama tidak lagi didukung",
    ],
    deliverables: [
      "Aplikasi desktop untuk Windows/macOS/Linux",
      "Database lokal atau terpusat",
      "Hak akses per pengguna",
      "Cetak laporan dan ekspor data",
      "Instalasi dan pelatihan tim",
    ],
    stack: ["Tauri / Electron", "TypeScript", "SQLite / PostgreSQL", "REST API"],
    timeline: "6–12 minggu",
    startPrice: "Rp 20.000.000",
  },
  {
    slug: "n8n",
    title: "Otomasi & Integrasi (n8n)",
    short: "Otomasi",
    icon: "⚡",
    summary: "Hubungkan aplikasi bisnis dan hentikan pekerjaan manual berulang dengan workflow n8n.",
    intro:
      "n8n adalah platform otomasi open source. Kami merancang workflow yang menghubungkan WhatsApp, CRM, spreadsheet, email, dan sistem internal — berjalan otomatis tanpa biaya lisensi per pengguna.",
    problems: [
      "Lead dari iklan dan WhatsApp dicatat manual",
      "Data harus dipindah dari satu aplikasi ke aplikasi lain",
      "Follow-up pelanggan sering terlewat",
      "Laporan harus direkap tangan setiap minggu",
    ],
    deliverables: [
      "Pemetaan proses dan workflow otomatis",
      "Integrasi WhatsApp, Google Sheets, CRM, email, dan API",
      "Notifikasi otomatis ke tim",
      "Penanganan error dan log eksekusi",
      "Panduan operasional dan serah terima",
    ],
    stack: ["n8n", "Webhook", "REST API", "Google Workspace", "WhatsApp Business API"],
    timeline: "3–14 hari per workflow",
    startPrice: "Rp 1.500.000",
  },
  {
    slug: "design",
    title: "Brand & Design",
    short: "Design",
    icon: "✦",
    summary: "Identitas visual dan desain produk yang membuat bisnis lebih mudah dipercaya.",
    intro:
      "Brand yang konsisten membuat bisnis terlihat serius. Kami menyusun identitas visual dan desain antarmuka yang selaras dengan cara pelanggan melihat Anda.",
    problems: [
      "Logo dan materi promosi tidak konsisten",
      "Tampilan produk sulit dipahami pengguna",
      "Brand terlihat mirip dengan kompetitor",
      "Belum punya panduan visual untuk tim",
    ],
    deliverables: [
      "Logo dan variannya",
      "Palet warna dan tipografi",
      "Panduan penggunaan brand",
      "Desain antarmuka web atau aplikasi",
      "Aset siap pakai untuk sosial media",
    ],
    stack: ["Figma", "Design System", "Prototyping", "Brand Guideline"],
    timeline: "7–21 hari kerja",
    startPrice: "Rp 4.000.000",
  },
];

export const processSteps = [
  {
    step: "01",
    title: "Discovery",
    desc: "Kami pelajari bisnis, target pengguna, dan masalah yang perlu diselesaikan. Hasilnya ringkasan kebutuhan dan ruang lingkup.",
  },
  {
    step: "02",
    title: "Design",
    desc: "Alur, wireframe, dan desain antarmuka disusun lebih dulu. Anda menyetujui arah visual sebelum masuk tahap kode.",
  },
  {
    step: "03",
    title: "Build",
    desc: "Pengembangan berjalan bertahap dengan demo berkala, sehingga Anda bisa memberi masukan di tengah proses.",
  },
  {
    step: "04",
    title: "Launch",
    desc: "Uji coba, perbaikan, peluncuran, lalu serah terima dokumentasi. Garansi perbaikan bug 30 hari setelah rilis.",
  },
];

export type Package = {
  name: string;
  price: string;
  note: string;
  best: boolean;
  features: string[];
};

export const packages: Package[] = [
  {
    name: "Starter",
    price: "Mulai Rp 3.500.000",
    note: "Cocok untuk UMKM yang baru mulai online.",
    best: false,
    features: [
      "Landing page 1 halaman",
      "Desain custom sesuai brand",
      "Responsif di semua perangkat",
      "Tombol WhatsApp dan form kontak",
      "SEO dasar dan domain setup",
      "2x revisi desain",
      "Pengerjaan 7–10 hari kerja",
    ],
  },
  {
    name: "Growth",
    price: "Mulai Rp 9.500.000",
    note: "Untuk bisnis yang butuh website lengkap dan siap tumbuh.",
    best: true,
    features: [
      "Hingga 5 halaman",
      "Copywriting dan struktur konten",
      "Animasi dan interaksi ringan",
      "Portofolio atau katalog produk",
      "Analytics dan SEO on-page",
      "3x revisi desain",
      "Pengerjaan 14–21 hari kerja",
    ],
  },
  {
    name: "Custom",
    price: "Sesuai lingkup",
    note: "Web app, mobile, desktop, dan otomasi n8n.",
    best: false,
    features: [
      "Analisis kebutuhan dan arsitektur",
      "Web app atau aplikasi mobile",
      "Software desktop dan integrasi API",
      "Workflow otomasi n8n",
      "Hak akses dan dashboard admin",
      "Dokumentasi dan pelatihan",
      "Garansi bug 30 hari",
    ],
  },
];

export const automationPackages: Package[] = [
  {
    name: "Satu Workflow",
    price: "Rp 1.500.000",
    note: "Satu alur otomasi untuk proses yang paling menyita waktu.",
    best: false,
    features: [
      "Analisis satu proses bisnis",
      "Integrasi 2–3 aplikasi (WhatsApp, Sheets, CRM, email)",
      "Pengujian dan penanganan error dasar",
      "Panduan operasional dan serah terima",
      "Garansi perbaikan workflow 30 hari",
    ],
  },
  {
    name: "Paket 3 Workflow",
    price: "Mulai Rp 4.000.000",
    note: "Tiga alur yang saling terhubung untuk tim operasional.",
    best: true,
    features: [
      "Tiga alur otomasi terhubung",
      "Log eksekusi dan notifikasi kegagalan",
      "Integrasi spreadsheet, CRM, dan pesan tim",
      "Dokumentasi alur dan pelatihan singkat",
      "Garansi perbaikan workflow 30 hari",
    ],
  },
  {
    name: "Otomasi Kustom",
    price: "Sesuai lingkup",
    note: "Untuk workflow kompleks, AI agent, atau API internal.",
    best: false,
    features: [
      "Analisis proses menyeluruh",
      "Integrasi API internal atau sistem lama",
      "Workflow bercabang dan pemrosesan data",
      "Monitoring dan maintenance",
      "Dokumentasi lengkap",
    ],
  },
];

export const carePlans: Package[] = [
  {
    name: "Care Basic",
    price: "Rp 350.000 / bulan",
    note: "Untuk website yang sudah berjalan dan perlu dijaga.",
    best: false,
    features: [
      "Backup mingguan",
      "Update keamanan dan dependensi",
      "Monitoring uptime",
      "Perbaikan bug kecil",
      "1x revisi konten per bulan",
    ],
  },
  {
    name: "Care Pro",
    price: "Rp 750.000 / bulan",
    note: "Untuk bisnis yang aktif memperbarui konten dan butuh respon cepat.",
    best: true,
    features: [
      "Semua isi Care Basic",
      "3x revisi konten per bulan",
      "Laporan performa bulanan",
      "Optimasi kecepatan berkala",
      "Respon prioritas di bawah 4 jam kerja",
    ],
  },
];

export type StudentPackage = {
  name: string;
  price: string;
  note: string;
  features: string[];
  timeline: string;
};

export const studentPackages: StudentPackage[] = [
  {
    name: "Mahasiswa Starter",
    price: "Mulai Rp 500.000",
    note: "Cocok untuk portofolio, CV online, atau landing page tugas kuliah.",
    features: [
      "Landing page 1 halaman",
      "Desain custom sesuai kepribadian Anda",
      "Responsif di ponsel dan desktop",
      "Deploy gratis ke GitHub Pages atau Vercel",
      "1x revisi desain",
    ],
    timeline: "3–5 hari kerja",
  },
  {
    name: "Tugas Akhir",
    price: "Mulai Rp 1.500.000",
    note: "Untuk skripsi atau tugas akhir yang membutuhkan aplikasi.",
    features: [
      "Sistem informasi sesuai kebutuhan penelitian",
      "Login multi-role (admin, user, dst.)",
      "Database dan CRUD lengkap",
      "Dokumentasi teknis dasar dan cara menjalankan",
      "Sesi bimbingan teknis untuk presentasi",
      "2x revisi fitur",
    ],
    timeline: "7–14 hari kerja",
  },
  {
    name: "Organisasi & Kampus",
    price: "Mulai Rp 2.000.000",
    note: "Untuk BEM, UKM, kepanitiaan, atau event kampus.",
    features: [
      "Website profil organisasi",
      "Halaman kegiatan dan berita",
      "Form pendaftaran anggota atau peserta",
      "Integrasi WhatsApp untuk kontak",
      "2x revisi desain",
    ],
    timeline: "7–14 hari kerja",
  },
];

export type Project = {
  slug: string;
  title: string;
  client: string;
  category: "Website" | "Web App" | "Aplikasi Mobile";
  segment: string;
  year: string;
  summary: string;
  challenge: string;
  solution: string;
  result: string;
  features: string[];
  tags: string[];
  repoUrl: string;
  demoUrl?: string;
  image?: string;
  imageAlt?: string;
  gallery?: { src: string; alt: string }[];
  logo?: string;
  accent?: [string, string];
  coverStats?: string[];
  mono?: string;
};

export const projects: Project[] = [
  {
    slug: "lancarwijaya-pool",
    title: "Lancarwijaya Pool",
    client: "PT Lancarwijaya Pool Indonesia",
    category: "Website",
    segment: "Klien Bisnis",
    year: "2026",
    summary:
      "Website profil dan landing page kontraktor kolam renang Surabaya–Sidoarjo dengan galeri proyek, FAQ, dan konsultasi langsung ke WhatsApp.",
    challenge:
      "Calon pemilik kolam butuh bukti kerja, informasi layanan, dan area layanan yang jelas sebelum menghubungi kontraktor.",
    solution:
      "Situs statis HTML/CSS/JS dengan delapan bagian utama: profil, enam layanan, galeri proyek berlightbox, alur pengerjaan delapan tahap, area layanan, FAQ, dan formulir konsultasi yang meneruskan pesan ke WhatsApp.",
    result:
      "Website tayang di lancarjayapool.web.id dengan dokumentasi proyek asli, metadata SEO lengkap, dan jalur konsultasi langsung tanpa perantara.",
    features: [
      "Landing page responsif dengan delapan bagian utama",
      "Galeri proyek dengan lightbox dan foto dokumentasi asli",
      "Form konsultasi otomatis ke WhatsApp",
      "SEO: canonical, Open Graph, Twitter Card",
      "FAQ accordion dan alur kerja delapan tahap",
      "Domain kustom lancarjayapool.web.id",
    ],
    tags: ["HTML", "CSS", "JavaScript", "SEO"],
    repoUrl: "https://github.com/Gading20/lancarwijayapool",
    demoUrl: "http://lancarjayapool.web.id/",
    image: "/portofolio/lancarwijaya-pool.webp",
    imageAlt: "Kolam renang rumah pribadi hasil dokumentasi proyek Lancarwijaya Pool",
    gallery: [
      {
        src: "/portofolio/lancarwijaya-pool-2.webp",
        alt: "Kolam renang taman dengan pepohonan di sekelilingnya",
      },
      {
        src: "/portofolio/lancarwijaya-pool-3.webp",
        alt: "Kolam renang rumah pribadi dengan deck kayu dan tepian batu alam",
      },
    ],
    accent: ["#0ea5e9", "#075985"],
    mono: "LP",
  },
  {
    slug: "sistem-akademik",
    title: "Sistem Akademik SMK Nurul Ulum",
    client: "SMK Nurul Ulum",
    category: "Web App",
    segment: "Klien Sekolah",
    year: "2026",
    summary:
      "Sistem informasi akademik terpadu: data master, delapan role pengguna, bank soal, ujian aman, penilaian, dan rapor.",
    challenge:
      "Proses akademik, ujian, dan rapor masih tersebar sehingga sekolah butuh satu sistem terpusat dengan hak akses berlapis.",
    solution:
      "Aplikasi Laravel 13 + MySQL 8 + Blade/Tailwind dengan delapan role dan Policy/Gate, bank soal tujuh tipe, ujian aman (timer server-side, token, randomisasi, autosave, log IP & user agent), leger/ranking/rapor, serta ekspor PDF/Excel/CSV.",
    result:
      "Data akademik dan ujian terpusat; guru, wali kelas, dan kepala sekolah mengakses data sesuai peran; laporan tersedia tanpa rekap manual.",
    features: [
      "Delapan role pengguna dengan authorization Policy/Gate",
      "Bank soal dan ujian: quiz, pre/post test, PTS, PAS, praktik",
      "Ujian aman: timer server-side, token, randomisasi, autosave",
      "Penilaian, leger, ranking, rapor, dan remedial",
      "Rekap kehadiran, nilai, dan jurnal guru",
      "Ekspor laporan PDF, Excel, dan CSV",
    ],
    tags: ["Laravel 13", "PHP 8.3", "MySQL 8", "Blade", "Tailwind"],
    repoUrl: "https://github.com/Gading20/sistem-akademik",
    logo: "/portofolio/smk-nurul-ulum.webp",
    coverStats: ["8 role", "40 tabel", "Bank soal"],
    accent: ["#16a34a", "#064e3b"],
    mono: "SA",
  },
  {
    slug: "jahitln",
    title: "Jahitln",
    client: "Jasa jahit dan penjahit lokal",
    category: "Aplikasi Mobile",
    segment: "Klien Bisnis",
    year: "2026",
    summary:
      "Aplikasi jasa jahit: pesan dari penjahit terdekat, analisis desain pakaian dengan AI, tracking pesanan, dan jadwal fitting.",
    challenge:
      "Pelanggan kesulitan menemukan penjahit, memperkirakan waktu pengerjaan, dan memantau status pesanan.",
    solution:
      "Aplikasi Flutter (GetX) dengan backend Flask/MySQL: katalog penjahit, pemesanan dan customize, tracking pesanan dengan nomor antrian, notifikasi, favorit, serta analisis foto desain dengan Gemini AI untuk estimasi kompleksitas dan hari pengerjaan.",
    result:
      "Alur pesan jahit dari pencarian penjahit sampai tracking ada dalam satu aplikasi; estimasi pengerjaan dibantu analisis AI.",
    features: [
      "Flutter + GetX untuk Android dan iOS",
      "Backend Flask, JWT, MySQL, dan rate limiter",
      "Analisis desain pakaian dengan Gemini AI",
      "Estimasi kompleksitas dan durasi pengerjaan",
      "Tracking pesanan dan nomor antrian",
      "Favorit, notifikasi, profil, dan verifikasi email",
    ],
    tags: ["Flutter", "Dart", "Flask", "MySQL", "Gemini AI"],
    repoUrl: "https://github.com/Gading20/Jahitln",
    image: "/portofolio/jahitln.webp",
    imageAlt: "Contoh gambar desain pakaian yang dianalisis fitur AI Jahitln",
    logo: "/portofolio/jahitln-logo.webp",
    accent: ["#1d4ed8", "#0f172a"],
    mono: "JL",
  },
  {
    slug: "modul-ajar-digital",
    title: "Modul Ajar Digital",
    client: "Guru dan sekolah",
    category: "Web App",
    segment: "Klien Pendidikan",
    year: "2026",
    summary:
      "Platform pembuatan dan pengelolaan modul ajar Kurikulum Merdeka dengan bantuan AI, dilengkapi editor ATP dan preview siap cetak.",
    challenge:
      "Guru butuh waktu lama menyusun modul ajar dan ATP yang lengkap serta sesuai format Kurikulum Merdeka.",
    solution:
      "Web app React 19 + Vite + Tailwind dengan backend Express + MySQL. Endpoint AI menghasilkan modul dan ATP (OpenAI-compatible atau Gemini), ditambah autentikasi JWT, Google OAuth, editor rich text, preview modul, dan rate limiting.",
    result:
      "Guru dapat membuat, menyimpan, menduplikasi, dan meninjau modul ajar serta ATP dari satu dashboard dengan bantuan AI.",
    features: [
      "Generate modul ajar dan ATP dengan AI",
      "Dua panggilan AI paralel untuk meta dan kegiatan",
      "Editor rich text, preview modul, dan editor ATP",
      "Autentikasi JWT, bcrypt, dan Google OAuth",
      "Rate limiting serta sanitasi HTML",
      "Monorepo: React 19, Express, MySQL",
    ],
    tags: ["React 19", "Vite", "Tailwind", "Express", "MySQL", "Gemini AI"],
    repoUrl: "https://github.com/Gading20/Modul-Ajar-Guru",
    image: "/portofolio/modul-ajar-guru.webp",
    imageAlt: "Ilustrasi antarmuka Modul Ajar Digital",
    accent: ["#6366f1", "#312e81"],
    mono: "MA",
  },
  {
    slug: "website-sekolah-smk",
    title: "Website SMK Nurul Ulum",
    client: "SMK Nurul Ulum Lebaksiu",
    category: "Website",
    segment: "Klien Sekolah",
    year: "2026",
    summary:
      "Website sekolah multi-halaman dengan profil, galeri, lima program keahlian, dan panel admin untuk mengelola konten.",
    challenge:
      "Informasi sekolah, galeri kegiatan, dan program keahlian perlu tersaji rapi dan mudah diperbarui tanpa menyentuh kode.",
    solution:
      "Frontend HTML/CSS/JS multi-halaman (beranda, galeri, lima halaman program) dengan backend Express/MySQL, panel admin, autentikasi JWT, upload gambar, konten dinamis, pengumuman, dan audit log.",
    result:
      "Sekolah punya situs resmi dengan lima halaman jurusan, galeri terkelola, dan pengumuman yang bisa diubah dari panel admin.",
    features: [
      "Multi-halaman: beranda, galeri, lima program keahlian",
      "Panel admin untuk galeri, program, pengumuman, konten",
      "Backend Express + MySQL dengan autentikasi JWT",
      "Upload gambar dengan validasi magic-byte",
      "Rate limit, Helmet CSP, dan audit log",
      "Ekspor/impor data JSON dan backup",
    ],
    tags: ["HTML", "CSS", "JavaScript", "Express", "MySQL", "JWT"],
    repoUrl: "https://github.com/Gading20/Web-sekolah",
    logo: "/portofolio/smk-nurul-ulum.webp",
    coverStats: ["5 jurusan", "Galeri", "Panel admin"],
    accent: ["#0f766e", "#134e4a"],
    mono: "WS",
  },
  {
    slug: "absensi-siswa",
    title: "Absensi Siswa",
    client: "SMK Nurul Ulum",
    category: "Web App",
    segment: "Proyek Mahasiswa",
    year: "2026",
    summary:
      "Aplikasi absensi siswa berbasis web untuk admin, wali kelas, kepala sekolah, dan siswa dengan laporan PDF dan Excel.",
    challenge:
      "Pencatatan kehadiran, pelanggaran, dan konseling siswa tersebar serta sulit direkap untuk semua peran.",
    solution:
      "Aplikasi PHP + MySQL dengan autentikasi terpusat multi-role, pencatatan absensi, pelanggaran, dan konseling, dashboard per peran, persetujuan pengajuan, serta ekspor laporan PDF/Excel memakai Dompdf dan PhpSpreadsheet.",
    result:
      "Admin, wali kelas, kepala sekolah, dan siswa punya akses data masing-masing; rekap absensi, pelanggaran, dan konseling bisa diunduh.",
    features: [
      "Empat role: admin, wali kelas, kepala sekolah, siswa",
      "Pencatatan absensi, pelanggaran, dan konseling",
      "Dashboard dan statistik per kelas",
      "Ekspor laporan PDF dan Excel",
      "Autentikasi terpusat dengan role",
      "Riwayat kehadiran siswa",
    ],
    tags: ["PHP", "MySQL", "Tailwind", "Dompdf", "PhpSpreadsheet"],
    repoUrl: "https://github.com/Gading20/absensi_siswa",
    logo: "/portofolio/adigitech.webp",
    coverStats: ["4 role", "PDF & Excel", "BK"],
    accent: ["#2563eb", "#172554"],
    mono: "AS",
  },
  {
    slug: "arnes-travel",
    title: "Arnes Travel",
    client: "Arnes Travel Bandung",
    category: "Aplikasi Mobile",
    segment: "Klien Bisnis",
    year: "2024",
    summary:
      "Aplikasi booking travel shuttle Bandung: login OTP, cek tiket, kode booking, dan data penumpang dalam satu aplikasi.",
    challenge:
      "Proses pemesanan tiket travel masih manual dan penumpang butuh bukti booking yang mudah dicek.",
    solution:
      "Aplikasi Flutter + GetX dengan koneksi MySQL (mysql1), alur splash–login–OTP–home, pilihan asal dan tujuan, kode booking, tampilan kursi, serta barcode tiket.",
    result:
      "Pemesanan travel bisa dilakukan dari aplikasi; penumpang melihat asal, tujuan, kursi, dan kode booking untuk verifikasi di loket.",
    features: [
      "Flutter + GetX",
      "Login dan verifikasi OTP",
      "Pilih rute asal dan tujuan",
      "Kode booking dan nomor kursi",
      "Tiket dengan barcode",
      "Data penumpang dan riwayat perjalanan",
    ],
    tags: ["Flutter", "Dart", "GetX", "MySQL"],
    repoUrl: "https://github.com/Gading20/arnes-flutter",
    image: "/portofolio/arnes-travel.webp",
    imageAlt: "Armada Arnes Travel dengan branding Arnes Shuttle",
    accent: ["#f97316", "#7c2d12"],
    mono: "AT",
  },
];

export type Testimonial = {
  quote: string;
  name: string;
  role: string;
};

export const testimonials: Testimonial[] = [
  {
    quote:
      "Komunikasinya jelas dari awal. Setiap tahap ada demo, jadi kami tahu progresnya tanpa harus menebak.",
    name: "Rina Prasetyo",
    role: "Pemilik, Klinik Pratama",
  },
  {
    quote:
      "Yang paling membantu justru sesi discovery. Masalah bisnis kami dipetakan dulu sebelum bicara teknis.",
    name: "Andi Kurniawan",
    role: "Operasional, Distribusi Retail",
  },
  {
    quote:
      "Otomasi n8n menghemat pekerjaan rekap harian. Tim sekarang fokus ke pelanggan, bukan salin data.",
    name: "Sari Wulandari",
    role: "Manajer, Tim Lapangan",
  },
];

export const faq = [
  {
    q: "Berapa lama pengerjaan sebuah website?",
    a: "Landing page sederhana 7–10 hari kerja. Website hingga 5 halaman 14–21 hari. Aplikasi web, mobile, atau desktop 4–12 minggu tergantung lingkup. Estimasi pasti diberikan setelah sesi discovery.",
  },
  {
    q: "Bagaimana alur pembayaran?",
    a: "Umumnya 50% di awal sebagai tanda jadi dan 50% setelah proyek selesai dan disetujui. Untuk proyek besar, pembayaran dibagi per tahap.",
  },
  {
    q: "Berapa kali revisi yang didapat?",
    a: "Paket Starter 2x revisi desain, Growth 3x. Revisi di luar itu dihitung sebagai penambahan lingkup dan disepakati sebelum dikerjakan.",
  },
  {
    q: "Apakah ada garansi setelah rilis?",
    a: "Ya. Garansi perbaikan bug 30 hari setelah rilis tanpa biaya tambahan. Perubahan fitur baru di luar lingkup awal dihitung terpisah.",
  },
  {
    q: "Siapa yang menyediakan domain dan hosting?",
    a: "Anda yang memiliki akun domain dan hosting agar kendali penuh ada di tangan Anda. Kami membantu proses pembelian, konfigurasi, dan deployment.",
  },
  {
    q: "Apakah Qubix melayani mahasiswa dan organisasi kampus?",
    a: "Ya. Ada paket khusus mahasiswa mulai Rp 500.000 untuk portofolio, tugas akhir, dan website organisasi kampus. Tunjukkan KTM saat konsultasi. Paket ini untuk penggunaan pribadi dan akademik, bukan proyek komersial.",
  },
  {
    q: "Apa itu n8n dan apakah bisnis saya butuh?",
    a: "n8n adalah alat otomasi untuk menghubungkan aplikasi yang Anda pakai. Cocok jika tim masih memindahkan data manual antar aplikasi, atau follow-up pelanggan sering terlewat.",
  },
];

export function getService(slug: string) {
  return services.find((service) => service.slug === slug);
}

export function getProject(slug: string) {
  return projects.find((project) => project.slug === slug);
}

export const navLinks = [
  { href: "/layanan", label: "Layanan" },
  { href: "/portofolio", label: "Portofolio" },
  { href: "/paket", label: "Paket" },
  { href: "/blog", label: "Blog" },
  { href: "/tentang", label: "Tentang" },
];
