import type { Metadata } from "next";
import Link from "next/link";
import Estimator from "../../components/estimator";
import PageHero from "../../components/page-hero";
import { automationPackages, carePlans, packages, studentPackages, waLink } from "../../lib/site";

function PackageCards({ items, showBadge = false }: { items: typeof packages; showBadge?: boolean }) {
  return (
    <div className="package-grid">
      {items.map((pkg) => (
        <article className={`package-card${showBadge && pkg.best ? " package-best" : ""}`} key={pkg.name}>
          {showBadge && pkg.best ? <span className="package-badge">Paling populer</span> : null}
          <h2>{pkg.name}</h2>
          <p className="package-price">{pkg.price}</p>
          <p className="package-note">{pkg.note}</p>
          <ul className="check-list">
            {pkg.features.map((feature) => (
              <li key={feature}>{feature}</li>
            ))}
          </ul>
          <a
            className={`button ${showBadge && pkg.best ? "primary" : "secondary"}`}
            href={waLink(`Halo Qubix Technologies, saya tertarik dengan ${pkg.name}.`)}
            target="_blank"
            rel="noopener noreferrer"
          >
            Tanya {pkg.name} ↗
          </a>
        </article>
      ))}
    </div>
  );
}

export const metadata: Metadata = {
  title: "Paket",
  description:
    "Paket pembuatan website dan aplikasi dari Qubix Technologies: Starter, Growth, Custom, serta paket khusus mahasiswa dan organisasi kampus.",
  alternates: { canonical: "/paket/" },
};

export default function PackagesPage() {
  return (
    <main>
      <PageHero
        label="03 — Paket"
        title={
          <>
            Pilih titik mulai,
            <br />
            <em>kami sesuaikan sisanya.</em>
          </>
        }
        desc="Rentang harga di bawah adalah titik awal. Lingkup akhir dan biaya pasti disepakati setelah sesi discovery, sebelum pekerjaan dimulai."
      >
        <Link className="button primary" href="/kontak">
          Minta penawaran ↗
        </Link>
      </PageHero>

      <section>
        <PackageCards items={packages} showBadge />
      </section>

      <section id="estimasi">
        <div className="section-heading">
          <div>
            <div className="section-label">Kalkulator estimasi</div>
            <h2>Hitung gambaran biaya dalam 10 detik.</h2>
          </div>
          <p className="section-intro">
            Pilih jenis proyek dan fitur tambahan. Angka yang muncul adalah perkiraan awal yang
            bisa langsung Anda kirim ke WhatsApp kami.
          </p>
        </div>
        <Estimator />
      </section>

      <section id="mahasiswa">
        <div className="section-label">Khusus mahasiswa &amp; kampus</div>
        <div className="section-heading">
          <h2>Punya proyek kuliah atau organisasi? Ada harga khusus.</h2>
          <p className="section-intro">
            Kami percaya mahasiswa juga butuh website yang rapi untuk portofolio, tugas akhir, dan
            kegiatan kampus. Tunjukkan KTM saat konsultasi untuk mendapatkan harga ini.
          </p>
        </div>
        <div className="package-grid">
          {studentPackages.map((pkg) => (
            <article className="package-card" key={pkg.name}>
              <h2>{pkg.name}</h2>
              <p className="package-price">{pkg.price}</p>
              <p className="package-note">{pkg.note}</p>
              <ul className="check-list">
                {pkg.features.map((feature) => (
                  <li key={feature}>{feature}</li>
                ))}
              </ul>
              <p className="package-meta">{pkg.timeline}</p>
              <a
                className="button secondary"
                href={waLink(`Halo Qubix Technologies, saya mahasiswa dan tertarik dengan paket ${pkg.name}.`)}
                target="_blank"
                rel="noopener noreferrer"
              >
                Tanya paket ini ↗
              </a>
            </article>
          ))}
        </div>
        <p className="package-disclaimer">
          Paket mahasiswa berlaku untuk penggunaan pribadi, tugas akhir, dan organisasi kampus.
          Untuk proyek komersial, gunakan paket bisnis di atas. Khusus tugas akhir, kami membantu
          membangun aplikasinya — naskah dan isi skripsi tetap dikerjakan sendiri.
        </p>
      </section>

      <section id="otomasi">
        <div className="section-heading">
          <h2>Otomasi n8n untuk proses yang menyita waktu.</h2>
          <p className="section-intro">
            Satu workflow dulu, lanjut setelah hasilnya terasa. Semua alur diserahkan beserta
            panduan operasional.
          </p>
        </div>
        <PackageCards items={automationPackages} showBadge />
      </section>

      <section id="perawatan">
        <div className="section-heading">
          <h2>Website sudah jadi? Jangan ditinggal.</h2>
          <p className="section-intro">
            Paket perawatan bulanan menjaga situs tetap aman, cepat, dan terbarui. Bisa dihentikan
            kapan saja dengan pemberitahuan sebelum tagihan berikutnya.
          </p>
        </div>
        <PackageCards items={carePlans} showBadge />
        <p className="package-disclaimer">
          Perawatan bersifat opsional. Klien tetap memegang kendali penuh atas akun dan kode
          sumber, termasuk jika memilih mengelola sendiri.
        </p>
      </section>

      <section>
        <div className="two-col">
          <div>
            <div className="section-label">Catatan</div>
            <h2 className="block-title">Yang perlu diketahui sebelum memesan.</h2>
          </div>
          <ul className="check-list">
            <li>Harga belum termasuk domain, hosting, dan biaya pihak ketiga.</li>
            <li>Pembayaran 50% di awal dan 50% setelah proyek disetujui.</li>
            <li>Revisi di luar kuota paket dihitung sebagai lingkup tambahan.</li>
            <li>Garansi perbaikan bug 30 hari setelah rilis untuk semua paket.</li>
            <li>Kode sumber, akun, dan dokumentasi diserahkan kepada Anda.</li>
          </ul>
        </div>
      </section>
    </main>
  );
}
