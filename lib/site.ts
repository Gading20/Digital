export const SITE_URL = "https://gading20.github.io/Digital";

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

export const process = [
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
  category: string;
  year: string;
  summary: string;
  challenge: string;
  solution: string;
  result: string;
  tags: string[];
};

export const projects: Project[] = [
  {
    slug: "portal-reservasi-klinik",
    title: "Portal Reservasi Klinik",
    category: "Website & Web App",
    year: "2026",
    summary: "Sistem reservasi online dengan jadwal dokter, pengingat otomatis, dan dashboard admin.",
    challenge:
      "Reservasi masih lewat telepon. Admin mencatat manual dan sering terjadi jadwal ganda.",
    solution:
      "Portal reservasi berbasis web dengan slot waktu terkunci, konfirmasi WhatsApp otomatis lewat n8n, dan dashboard untuk mengatur jadwal dokter.",
    result:
      "Pencatatan manual berkurang, jadwal ganda tidak lagi terjadi, dan pasien mendapat konfirmasi tanpa perlu ditelepon.",
    tags: ["Next.js", "n8n", "WhatsApp API"],
  },
  {
    slug: "kasir-multi-cabang",
    title: "Aplikasi Kasir Multi-Cabang",
    category: "Software Desktop",
    year: "2025",
    summary: "Aplikasi kasir desktop dengan sinkronisasi stok antar cabang dan laporan harian.",
    challenge:
      "Setiap cabang memakai file Excel sendiri. Stok sering selisih dan laporan pusat terlambat.",
    solution:
      "Aplikasi desktop dengan database terpusat, sinkronisasi stok, cetak struk, dan rekap otomatis yang dikirim ke pusat setiap tutup toko.",
    result:
      "Stok antar cabang konsisten dan laporan harian tersedia otomatis tanpa rekap manual.",
    tags: ["Tauri", "PostgreSQL", "TypeScript"],
  },
  {
    slug: "absensi-lapangan",
    title: "Aplikasi Absensi Lapangan",
    category: "Aplikasi Mobile",
    year: "2025",
    summary: "Absensi berbasis lokasi untuk tim lapangan dengan rekap otomatis ke spreadsheet.",
    challenge:
      "Tim lapangan tersebar di banyak titik. Absensi lewat chat sulit diverifikasi dan direkap.",
    solution:
      "Aplikasi mobile dengan validasi lokasi, foto kehadiran, dan pengiriman rekap otomatis ke Google Sheets melalui n8n.",
    result:
      "Rekap kehadiran tersedia setiap hari tanpa admin menyalin data secara manual.",
    tags: ["React Native", "Expo", "n8n"],
  },
  {
    slug: "otomasi-lead-crm",
    title: "Otomasi Lead WhatsApp ke CRM",
    category: "Otomasi n8n",
    year: "2026",
    summary: "Workflow yang menangkap lead dari iklan, mencatat ke CRM, dan menjadwalkan follow-up.",
    challenge:
      "Lead dari iklan masuk ke WhatsApp pribadi dan sering lupa ditindaklanjuti.",
    solution:
      "Workflow n8n membaca pesan masuk, menyimpan data ke CRM dan spreadsheet, memberi notifikasi ke tim, lalu mengirim pengingat follow-up bertahap.",
    result:
      "Semua lead tercatat rapi dan follow-up berjalan sesuai jadwal tanpa diingat manual.",
    tags: ["n8n", "Webhook", "Google Sheets"],
  },
  {
    slug: "company-profile-manufaktur",
    title: "Website Company Profile Manufaktur",
    category: "Website",
    year: "2024",
    summary: "Website profil perusahaan dengan katalog produk dan permintaan penawaran.",
    challenge:
      "Perusahaan hanya punya brosur PDF. Calon pembeli sulit menilai kapasitas produksi.",
    solution:
      "Website profil dengan halaman kapasitas produksi, katalog produk, sertifikasi, dan form permintaan penawaran yang langsung masuk ke WhatsApp sales.",
    result:
      "Calon pembeli dapat menilai perusahaan sebelum menghubungi, sehingga percakapan sales lebih terarah.",
    tags: ["Next.js", "SEO", "WhatsApp"],
  },
  {
    slug: "rebranding-koperasi-digital",
    title: "Rebranding Koperasi Digital",
    category: "Brand & Design",
    year: "2024",
    summary: "Identitas visual baru dan panduan brand untuk koperasi yang bertransformasi digital.",
    challenge:
      "Identitas lama terasa kuno dan tidak mewakili layanan digital yang baru diluncurkan.",
    solution:
      "Logo baru, palet warna, tipografi, panduan brand, dan template materi promosi yang bisa dipakai tim internal.",
    result:
      "Materi promosi konsisten dan layanan digital lebih mudah dikenali anggota.",
    tags: ["Figma", "Brand Guideline", "Design System"],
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
