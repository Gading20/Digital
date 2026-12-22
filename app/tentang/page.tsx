import type { Metadata } from "next";
import Link from "next/link";
import PageHero from "../../components/page-hero";
import { defaultWaMessage, processSteps, site, waLink } from "../../lib/site";

export const metadata: Metadata = {
  title: "Tentang",
  description:
    "Qubix Technologies adalah partner digital untuk bisnis yang ingin membangun website, aplikasi, dan otomasi dengan rapi.",
  alternates: { canonical: "/tentang/" },
};

export default function AboutPage() {
  return (
    <main>
      <PageHero
        label="04 — Tentang kami"
        title={
          <>
            Teknologi yang rapi,
            <br />
            <em>bisnis yang lebih tenang.</em>
          </>
        }
        desc={`${site.name} adalah partner digital untuk bisnis yang ingin membangun website, aplikasi, dan otomasi tanpa proses yang membingungkan.`}
      >
        <a className="button primary" href={waLink(defaultWaMessage)} target="_blank" rel="noopener noreferrer">
          Mulai ngobrol ↗
        </a>
        <Link className="button secondary" href="/portofolio">
          Lihat portofolio
        </Link>
      </PageHero>

      <section>
        <div className="two-col">
          <div>
            <div className="section-label">Prinsip kerja</div>
            <h2 className="block-title">Tiga hal yang kami pegang.</h2>
          </div>
          <div className="value-list">
            <div className="value-item">
              <h3>Jelas sejak awal</h3>
              <p>
                Ruang lingkup, waktu, dan biaya ditulis sebelum pekerjaan dimulai. Perubahan
                disepakati bersama, bukan diam-diam.
              </p>
            </div>
            <div className="value-item">
              <h3>Anda yang memiliki</h3>
              <p>
                Kode sumber, akun domain, hosting, dan dokumentasi menjadi milik Anda. Tidak ada
                ketergantungan yang mengunci bisnis.
              </p>
            </div>
            <div className="value-item">
              <h3>Sederhana lebih dulu</h3>
              <p>
                Fitur dibangun hanya jika dibutuhkan. Sistem yang sederhana lebih murah dirawat dan
                lebih mudah dikembangkan nanti.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section>
        <div className="section-label">Cara kami bekerja</div>
        <h2 className="block-title">Empat tahap, tanpa kejutan.</h2>
        <div className="steps">
          {processSteps.map((item) => (
            <article className="step" key={item.step}>
              <span className="step-num">{item.step}</span>
              <h3>{item.title}</h3>
              <p>{item.desc}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="cta-section">
        <div className="manifesto">
          <div className="section-label">Mulai dari sini</div>
          <h2>Punya proyek dalam pikiran?</h2>
          <p>
            Ceritakan singkat kebutuhan Anda. Kami bantu petakan langkah paling masuk akal untuk
            dimulai.
          </p>
          <div className="actions">
            <Link className="button primary" href="/kontak">
              Hubungi kami ↗
            </Link>
            <Link className="button secondary" href="/paket">
              Lihat paket
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
