export type ArticleBlock =
  | { type: "p"; text: string }
  | { type: "h2"; text: string }
  | { type: "ul"; items: string[] };

export type Article = {
  slug: string;
  title: string;
  description: string;
  date: string;
  readTime: string;
  category: string;
  blocks: ArticleBlock[];
};

export const articles: Article[] = [
  {
    slug: "memilih-jasa-pembuatan-website-umkm",
    title: "Panduan Memilih Jasa Pembuatan Website untuk UMKM",
    description:
      "Cara memilih jasa pembuatan website untuk UMKM: hal yang perlu ditanyakan, tanda vendor yang rapi, dan kesalahan yang sering terjadi.",
    date: "2026-12-10",
    readTime: "5 menit",
    category: "Website",
    blocks: [
      {
        type: "p",
        text: "Banyak UMKM akhirnya membeli website karena ikut tren, bukan karena tahu tujuannya. Akibatnya situs jarang dibuka dan tidak pernah mendatangkan pelanggan. Sebelum memilih jasa, putuskan dulu apa yang ingin dicapai: orang menemukan nomor WhatsApp Anda, mengisi formulir, atau membeli produk langsung.",
      },
      { type: "h2", text: "1. Mulai dari tujuan, bukan tampilan" },
      {
        type: "p",
        text: "Website yang baik menjawab satu pertanyaan calon pelanggan: apakah bisnis ini bisa dipercaya dan bagaimana cara menghubunginya? Tulis dulu tiga hal yang harus dilakukan pengunjung. Daftar itu menjadi dasar penilaian penawaran vendor, bukan warna tombolnya.",
      },
      { type: "h2", text: "2. Tanyakan siapa yang memiliki aset" },
      {
        type: "p",
        text: "Pastikan domain, hosting, kode sumber, dan akun layanan menjadi milik Anda. Vendor yang sehat akan menjelaskan hal ini di awal. Jika aset dipegang vendor dan Anda hanya diberi akses terbatas, biaya pindah di kemudian hari bisa mahal.",
      },
      { type: "h2", text: "3. Minta rincian ruang lingkup dan revisi" },
      {
        type: "ul",
        items: [
          "Berapa halaman atau fitur yang termasuk?",
          "Berapa kali revisi desain?",
          "Kapan pembayaran dilakukan, dan apa yang menjadi pemicunya?",
          "Apakah ada garansi perbaikan bug setelah rilis? Berapa lama?",
          "Apakah termasuk pelatihan agar tim bisa memperbarui konten?",
        ],
      },
      { type: "h2", text: "4. Waspadai harga yang terlalu murah tanpa kejelasan" },
      {
        type: "p",
        text: "Paket murah tidak selalu buruk. Namun harga jauh di bawah pasar sering berarti template dipakai ulang, revisi dihitung terpisah, atau dukungan hilang setelah peluncuran. Bandingkan yang Anda dapat, bukan hanya angka awalnya.",
      },
      { type: "h2", text: "5. Cek kecepatan dan tampilan di ponsel" },
      {
        type: "p",
        text: "Sebagian besar pelanggan UMKM membuka situs dari ponsel. Minta vendor menunjukkan contoh situs mereka yang sudah live, lalu buka dari sinyal seluler. Situs yang lambat lebih dari beberapa detik kehilangan pengunjung sebelum halaman pertama selesai dimuat.",
      },
      {
        type: "p",
        text: "Jika lima hal di atas sudah jelas dalam penawaran tertulis, proses kerja sama akan jauh lebih tenang. Di Qubix Technologies, poin-poin ini selalu masuk ke ruang lingkup sebelum pekerjaan dimulai.",
      },
    ],
  },
  {
    slug: "otomasi-bisnis-dengan-n8n",
    title: "5 Proses Bisnis yang Bisa Diotomasi dengan n8n",
    description:
      "Contoh nyata otomasi bisnis dengan n8n: pencatatan lead, rekap absensi, laporan harian, pengingat follow-up, dan sinkronisasi stok.",
    date: "2026-12-12",
    readTime: "6 menit",
    category: "Otomasi",
    blocks: [
      {
        type: "p",
        text: "n8n adalah alat otomasi yang menghubungkan aplikasi lewat alur kerja. Anda menyusun langkah seperti diagram: ketika X terjadi, lakukan Y. Tidak perlu mengganti aplikasi yang sudah dipakai tim — n8n menempel di antaranya.",
      },
      { type: "h2", text: "1. Lead dari iklan dan WhatsApp masuk CRM" },
      {
        type: "p",
        text: "Pesan pertama calon pelanggan memicu alur yang menyimpan nama, nomor, dan sumber iklan ke CRM atau Google Sheets, lalu mengabari tim sales. Tidak ada lagi lead yang terkubur di chat pribadi.",
      },
      { type: "h2", text: "2. Follow-up otomatis terjadwal" },
      {
        type: "p",
        text: "Setelah lead tercatat, n8n bisa mengirim pengingat bertahap: hari pertama, ketiga, dan ketujuh. Jika pelanggan membalas, status di CRM berubah dan pengingat berhenti.",
      },
      { type: "h2", text: "3. Rekap harian absensi atau kasir" },
      {
        type: "ul",
        items: [
          "Data dari aplikasi lapangan masuk ke spreadsheet",
          "Rekap harian dikirim ke grup atau email manajer",
          "Selisih di atas batas tertentu memicu peringatan",
        ],
      },
      { type: "h2", text: "4. Sinkronisasi stok atau data pelanggan" },
      {
        type: "p",
        text: "Banyak bisnis masih menyalin data dari toko online ke gudang secara manual. n8n dapat menjalankan sinkronisasi berkala, termasuk mencatat perubahan agar kesalahan bisa ditelusuri.",
      },
      { type: "h2", text: "5. Laporan mingguan tanpa menyalin data" },
      {
        type: "p",
        text: "Alur mengambil angka dari beberapa sumber, menyusun ringkasan, lalu mengirimnya ke pemilik usaha setiap Senin pagi. Waktu yang dulu dipakai merekap bisa dipakai untuk mengambil keputusan.",
      },
      { type: "h2", text: "Mulai dari satu alur dulu" },
      {
        type: "p",
        text: "Otomasi yang berhasil dimulai dari satu proses paling menyakitkan, bukan dari lima sekaligus. Ukur waktu yang dihemat selama dua minggu, baru lanjut ke alur berikutnya. Tim Qubix membantu memetakan alur pertama dalam sesi konsultasi.",
      },
    ],
  },
  {
    slug: "estimasi-biaya-aplikasi-mobile",
    title: "Berapa Estimasi Biaya Membuat Aplikasi Mobile di Indonesia?",
    description:
      "Faktor yang menentukan biaya aplikasi mobile, rentang estimasi, dan cara menekan biaya tanpa mengorbankan kualitas.",
    date: "2026-12-14",
    readTime: "5 menit",
    category: "Mobile",
    blocks: [
      {
        type: "p",
        text: "Pertanyaan pertama hampir setiap klien: berapa biayanya? Jawaban jujurnya, tergantung jumlah layar, hak akses, dan integrasi. Namun ada cara menghitung gambaran kasarnya sebelum konsultasi.",
      },
      { type: "h2", text: "Faktor yang paling menentukan biaya" },
      {
        type: "ul",
        items: [
          "Jumlah layar dan alur pengguna",
          "Login, peran pengguna, dan tingkat keamanan",
          "Integrasi dengan sistem yang sudah ada, seperti pembayaran atau CRM",
          "Kebutuhan offline dan sinkronisasi data",
          "Kesiapan aset: desain, konten, dan aturan bisnis",
        ],
      },
      { type: "h2", text: "Rentang kasar di pasar Indonesia" },
      {
        type: "p",
        text: "Aplikasi internal sederhana dengan beberapa layar dan satu jenis pengguna biasanya mulai sekitar belasan juta rupiah. Aplikasi pelanggan dengan katalog, pembayaran, dan notifikasi bisa masuk puluhan hingga ratusan juta, tergantung kompleksitas. Angka pasti selalu mengikuti ruang lingkup tertulis.",
      },
      { type: "h2", text: "Cara menekan biaya dengan benar" },
      {
        type: "p",
        text: "Rilis versi pertama yang menjawab satu masalah utama, lalu kembangkan setelah ada pengguna nyata. Satu basis kode untuk Android dan iOS juga mengurangi biaya dibanding membangun dua aplikasi terpisah.",
      },
      { type: "h2", text: "Jangan lupa biaya setelah rilis" },
      {
        type: "p",
        text: "Pengembangan adalah awal. Siapkan anggaran untuk pembaruan sistem, perubahan aturan toko aplikasi, dan perbaikan setelah pengguna memakainya. Paket perawatan bulanan membuat biaya ini lebih terukur.",
      },
      {
        type: "p",
        text: "Gunakan kalkulator estimasi di halaman paket untuk mendapat gambaran awal, lalu lanjut ke sesi discovery agar angka dan lingkupnya jelas.",
      },
    ],
  },
];

export function getArticle(slug: string) {
  return articles.find((article) => article.slug === slug);
}
