import type { Metadata } from "next";
import Link from "next/link";
import PageHero from "../../components/page-hero";
import PortfolioGrid from "../../components/portfolio-grid";

export const metadata: Metadata = {
  title: "Portofolio",
  description:
    "Studi kasus nyata website, web app, dan aplikasi mobile untuk klien bisnis, sekolah, dan proyek mahasiswa oleh Qubix Technologies.",
  alternates: { canonical: "/portofolio/" },
};

export default function PortfolioPage() {
  return (
    <main>
      <PageHero
        label="02 — Portofolio"
        title={
          <>
            Karya nyata,
            <br />
            <em>bukan sekadar janji.</em>
          </>
        }
        desc="Tujuh proyek pilihan untuk klien bisnis, sekolah, dan proyek mahasiswa. Setiap kartu memuat tantangan, solusi, fitur utama, dan tautan repository."
      >
        <Link className="button primary" href="/kontak">
          Diskusikan proyek Anda ↗
        </Link>
        <a
          className="button secondary"
          href="https://github.com/Gading20"
          target="_blank"
          rel="noopener noreferrer"
        >
          Lihat GitHub ↗
        </a>
      </PageHero>

      <section>
        <div className="fact-row porto-summary">
          <div>
            <span>Total proyek</span>
            <strong>07 proyek</strong>
          </div>
          <div>
            <span>Klien</span>
            <strong>06 klien bisnis &amp; sekolah</strong>
          </div>
          <div>
            <span>Proyek kampus</span>
            <strong>01 proyek mahasiswa</strong>
          </div>
        </div>
        <PortfolioGrid />
      </section>
    </main>
  );
}
