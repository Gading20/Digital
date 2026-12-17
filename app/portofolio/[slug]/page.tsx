import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import PageHero from "../../../components/page-hero";
import { getProject, projects, waLink } from "../../../lib/site";

type Params = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) return {};
  return {
    title: project.title,
    description: project.summary,
    alternates: { canonical: `/portofolio/${project.slug}/` },
  };
}

export default async function ProjectDetailPage({ params }: Params) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();

  const others = projects.filter((item) => item.slug !== project.slug).slice(0, 2);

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
        <Link className="button secondary" href="/portofolio">
          Semua portofolio
        </Link>
      </PageHero>

      <section>
        <div className="case-grid">
          <article className="case-block">
            <span className="case-label">Masalah</span>
            <h2>Tantangan</h2>
            <p>{project.challenge}</p>
          </article>
          <article className="case-block">
            <span className="case-label">Solusi</span>
            <h2>Yang kami bangun</h2>
            <p>{project.solution}</p>
          </article>
          <article className="case-block">
            <span className="case-label">Hasil</span>
            <h2>Dampak</h2>
            <p>{project.result}</p>
          </article>
        </div>
        <div className="tag-row">
          {project.tags.map((tag) => (
            <span className="tag" key={tag}>
              {tag}
            </span>
          ))}
        </div>
      </section>

      <section>
        <div className="section-label">Proyek lain</div>
        <div className="project-grid project-grid-two">
          {others.map((item) => (
            <Link className="project-card" href={`/portofolio/${item.slug}`} key={item.slug}>
              <div className="project-top">
                <span>{item.category}</span>
                <span>{item.year}</span>
              </div>
              <h3>{item.title}</h3>
              <p>{item.summary}</p>
              <span className="card-more">Baca studi kasus ↗</span>
            </Link>
          ))}
        </div>
      </section>
    </main>
  );
}
