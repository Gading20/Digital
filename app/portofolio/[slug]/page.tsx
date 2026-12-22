import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import PageHero from "../../../components/page-hero";
import ProjectCard, { ProjectCover } from "../../../components/project-card";
import { asset, getProject, projects, SITE_URL, waLink } from "../../../lib/site";

type Params = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) return {};
  return {
    title: `${project.title} — Studi Kasus`,
    description: project.summary,
    alternates: { canonical: `/portofolio/${project.slug}/` },
    openGraph: {
      type: "article",
      title: `${project.title} — Studi Kasus`,
      description: project.summary,
      images: project.image
        ? [{ url: `${SITE_URL}${project.image}`, width: 1200, height: 750, alt: project.imageAlt ?? project.title }]
        : undefined,
    },
  };
}

export default async function ProjectDetailPage({ params }: Params) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();

  const others = projects.filter((item) => item.slug !== project.slug).slice(0, 3);
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "CreativeWork",
    name: project.title,
    description: project.summary,
    dateCreated: project.year,
    inLanguage: "id",
    about: project.category,
    keywords: project.tags.join(", "),
    url: `https://gading20.github.io/Digital/portofolio/${project.slug}/`,
    sameAs: project.repoUrl,
  };

  return (
    <main>
      <PageHero
        label={`${project.category} — ${project.year}`}
        title={project.title}
        desc={project.summary}
      >
        <a
          className="button primary"
          href={waLink(`Halo Qubix Technologies, saya ingin membuat proyek seperti ${project.title}.`)}
          target="_blank"
          rel="noopener noreferrer"
        >
          Buat yang serupa ↗
        </a>
        {project.demoUrl && (
          <a
            className="button secondary"
            href={project.demoUrl}
            target="_blank"
            rel="noopener noreferrer"
          >
            Kunjungi website ↗
          </a>
        )}
        <a
          className="button secondary"
          href={project.repoUrl}
          target="_blank"
          rel="noopener noreferrer"
        >
          Repo GitHub ↗
        </a>
      </PageHero>

      <section className="case-showcase-section">
        <div className="case-media">
          <ProjectCover project={project} />
        </div>
        <div className="case-meta">
          <div>
            <span>Klien</span>
            <strong>{project.client}</strong>
          </div>
          <div>
            <span>Kategori</span>
            <strong>{project.category}</strong>
          </div>
          <div>
            <span>Tahun</span>
            <strong>{project.year}</strong>
          </div>
          <div>
            <span>Repository</span>
            <a href={project.repoUrl} target="_blank" rel="noopener noreferrer">
              GitHub ↗
            </a>
          </div>
        </div>
        {project.gallery && project.gallery.length > 0 && (
          <div className="case-gallery">
            {project.gallery.map((image) => (
              <figure key={image.src}>
                <img
                  src={asset(image.src)}
                  alt={image.alt}
                  width={900}
                  height={600}
                  loading="lazy"
                  decoding="async"
                />
              </figure>
            ))}
          </div>
        )}
      </section>

      <section>
        <div className="case-grid">
          <article className="case-block">
            <span className="case-label">Masalah</span>
            <h2>Tantangan</h2>
            <p>{project.challenge}</p>
          </article>
          <article className="case-block">
            <span className="case-label">Solusi</span>
            <h2>Yang dibangun</h2>
            <p>{project.solution}</p>
          </article>
          <article className="case-block">
            <span className="case-label">Hasil</span>
            <h2>Dampak</h2>
            <p>{project.result}</p>
          </article>
        </div>
      </section>

      <section className="case-detail-section">
        <div className="two-col">
          <div>
            <div className="section-label">Fitur utama</div>
            <h2 className="block-title">Yang ada di dalamnya.</h2>
            <ul className="check-list">
              {project.features.map((feature) => (
                <li key={feature}>{feature}</li>
              ))}
            </ul>
          </div>
          <div>
            <div className="section-label">Teknologi</div>
            <h2 className="block-title">Stack yang dipakai.</h2>
            <div className="tag-row">
              {project.tags.map((tag) => (
                <span className="tag" key={tag}>
                  {tag}
                </span>
              ))}
            </div>
            <div className="case-links">
              <a
                className="button secondary"
                href={project.repoUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                Kode di GitHub ↗
              </a>
              {project.demoUrl && (
                <a
                  className="button primary"
                  href={project.demoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Kunjungi website ↗
                </a>
              )}
            </div>
          </div>
        </div>
      </section>

      <section>
        <div className="section-label">Proyek lain</div>
        <div className="portfolio-grid portfolio-grid-three">
          {others.map((item) => (
            <ProjectCard key={item.slug} project={item} />
          ))}
        </div>
        <div className="center-action">
          <Link className="button secondary" href="/portofolio">
            Semua portofolio
          </Link>
        </div>
      </section>

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
    </main>
  );
}
