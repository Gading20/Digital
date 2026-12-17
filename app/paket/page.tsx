import type { Metadata } from "next";
import Link from "next/link";
import PageHero from "../../components/page-hero";
import { packages, waLink } from "../../lib/site";

export const metadata: Metadata = {
  title: "Paket",
  description:
    "Paket pembuatan website dan aplikasi dari Qubix Technologies: Starter, Growth, dan Custom sesuai kebutuhan bisnis.",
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
        <div className="package-grid">
          {packages.map((pkg) => (
            <article className={`package-card${pkg.best ? " package-best" : ""}`} key={pkg.name}>
              {pkg.best ? <span className="package-badge">Paling populer</span> : null}
              <h2>{pkg.name}</h2>
              <p className="package-price">{pkg.price}</p>
              <p className="package-note">{pkg.note}</p>
              <ul className="check-list">
                {pkg.features.map((feature) => (
                  <li key={feature}>{feature}</li>
                ))}
              </ul>
              <a
                className={`button ${pkg.best ? "primary" : "secondary"}`}
                href={waLink(`Halo Qubix Technologies, saya tertarik dengan paket ${pkg.name}.`)}
                target="_blank"
                rel="noopener noreferrer"
              >
                Pilih {pkg.name} ↗
              </a>
            </article>
          ))}
        </div>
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
