import type { Metadata } from "next";
import PageHero from "../../components/page-hero";
import { site } from "../../lib/site";

export const metadata: Metadata = {
  title: "Syarat & Ketentuan",
  description: "Syarat dan ketentuan layanan Qubix Technologies.",
  alternates: { canonical: "/syarat/" },
};

export default function TermsPage() {
  return (
    <main>
      <PageHero
        label="Legal — Ketentuan"
        title="Syarat & Ketentuan"
        desc="Ringkasan aturan kerja sama. Detail akhir selalu dituangkan dalam penawaran tertulis per proyek. Terakhir diperbarui: 18 Desember 2026."
      />
      <section>
        <article className="prose">
          <h2>Ruang lingkup</h2>
          <p>
            Setiap proyek dimulai dengan penawaran tertulis yang memuat ruang lingkup, waktu
            pengerjaan, jumlah revisi, dan biaya. Pekerjaan di luar ruang lingkup dihitung sebagai
            lingkup tambahan dan disepakati sebelum dikerjakan.
          </p>
          <h2>Harga dan pembayaran</h2>
          <p>
            Harga di situs adalah titik awal. Pembayaran umumnya 50% sebagai tanda jadi dan 50%
            setelah proyek selesai dan disetujui. Proyek besar dapat dibagi per tahap sesuai
            kesepakatan. Harga belum termasuk domain, hosting, dan biaya pihak ketiga.
          </p>
          <h2>Revisi</h2>
          <p>
            Kuota revisi mengikuti paket yang dipilih. Revisi besar yang mengubah arah desain atau
            menambah fitur baru dianggap pekerjaan tambahan.
          </p>
          <h2>Garansi</h2>
          <p>
            Kami memberikan garansi perbaikan bug selama 30 hari setelah rilis untuk fitur yang
            tercantum dalam ruang lingkup. Garansi tidak mencakup perubahan fitur, kerusakan akibat
            pihak lain, atau perubahan layanan pihak ketiga.
          </p>
          <h2>Kepemilikan hasil kerja</h2>
          <p>
            Setelah pelunasan, kode sumber, aset desain, dan dokumentasi proyek menjadi milik klien.
            Domain dan hosting didaftarkan atas nama klien.
          </p>
          <h2>Paket mahasiswa</h2>
          <p>
            Paket mahasiswa berlaku untuk penggunaan pribadi, tugas akhir, dan organisasi kampus,
            dibuktikan dengan KTM saat konsultasi. Paket ini bukan untuk proyek komersial. Untuk
            tugas akhir, kami membangun aplikasi; naskah dan isi skripsi tetap tanggung jawab
            mahasiswa.
          </p>
          <h2>Hubungi kami</h2>
          <p>Pertanyaan tentang ketentuan ini dapat dikirim melalui WhatsApp {site.waDisplay}.</p>
        </article>
      </section>
    </main>
  );
}
