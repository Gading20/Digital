import Link from "next/link";
import type { CSSProperties } from "react";
import { asset, type Project } from "../lib/site";

export function ProjectCover({ project }: { project: Project }) {
  const style = project.accent
    ? ({ "--cover-a": project.accent[0], "--cover-b": project.accent[1] } as CSSProperties)
    : undefined;

  return (
    <div className="porto-cover" style={style}>
      {project.image ? (
        <>
          <img
            className="porto-cover-img"
            src={asset(project.image)}
            alt={project.imageAlt ?? project.title}
            width={1200}
            height={750}
            loading="lazy"
            decoding="async"
          />
          {project.logo && (
            <span className="porto-cover-logo">
              <img src={asset(project.logo)} alt="" width={48} height={48} loading="lazy" decoding="async" />
            </span>
          )}
        </>
      ) : (
        <div className="porto-art">
          {project.logo ? (
            <span className="porto-art-logo">
              <img src={asset(project.logo)} alt="" width={110} height={110} loading="lazy" decoding="async" />
            </span>
          ) : (
            <span className="porto-art-mono" aria-hidden="true">
              {project.mono}
            </span>
          )}
          {project.coverStats && (
            <div className="porto-art-stats">
              {project.coverStats.map((stat) => (
                <span key={stat}>{stat}</span>
              ))}
            </div>
          )}
        </div>
      )}
      <span className="porto-segment">{project.segment}</span>
    </div>
  );
}

export default function ProjectCard({
  project,
  featured = false,
}: {
  project: Project;
  featured?: boolean;
}) {
  return (
    <Link
      className={`porto-card${featured ? " porto-card-featured" : ""}`}
      href={`/portofolio/${project.slug}`}
    >
      <ProjectCover project={project} />
      <div className="porto-body">
        <div className="project-top">
          <span>{project.category}</span>
          <span>{project.year}</span>
        </div>
        <h3>{project.title}</h3>
        <span className="porto-client">{project.client}</span>
        <p>{project.summary}</p>
        <div className="tag-row">
          {project.tags.slice(0, featured ? 5 : 3).map((tag) => (
            <span className="tag tag-sm" key={tag}>
              {tag}
            </span>
          ))}
        </div>
        <span className="card-more">Lihat studi kasus ↗</span>
      </div>
    </Link>
  );
}
