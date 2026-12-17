import type { Metadata } from "next";
import Link from "next/link";
import PageHero from "../../components/page-hero";
import { projects } from "../../lib/site";

export const metadata: Metadata = {
  title: "Portofolio",
  description:
    "Contoh studi kasus website, aplikasi mobile, software desktop, otomasi n8n, dan desain brand oleh Qubix Technologies.",
  alternates: { canonical: "/portofolio/" },
};

export default function PortfolioPage() {
  return (
    <main>
      <PageHero
        label="02 — Portofolio"
        title={
          <>
            Masalah nyata,
            <br />
            <em>solusi yang dipakai.</em>
          </>
        }
        desc="Kumpulan contoh pekerjaan beserta masalah, solusi, dan hasilnya. Setiap proyek dimulai dari pemahaman kebutuhan, bukan dari template."
      >
        <Link className="button primary" href="/kontak">
          Diskusikan proyek Anda ↗
        </Link>
      </PageHero>

      <section>
        <div className="project-grid project-grid-wide">
          {projects.map((project) => (
            <Link className="project-card" href={`/portofolio/${project.slug}`} key={project.slug}>
              <div className="project-top">
                <span>{project.category}</span>
                <span>{project.year}</span>
              </div>
              <h3>{project.title}</h3>
              <p>{project.summary}</p>
              <div className="tag-row">
                {project.tags.map((tag) => (
                  <span className="tag tag-sm" key={tag}>
                    {tag}
                  </span>
                ))}
              </div>
              <span className="card-more">Baca studi kasus ↗</span>
            </Link>
          ))}
        </div>
      </section>
    </main>
  );
}
