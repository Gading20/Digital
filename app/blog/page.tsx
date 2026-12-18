import type { Metadata } from "next";
import Link from "next/link";
import PageHero from "../../components/page-hero";
import { articles } from "../../lib/articles";

export const metadata: Metadata = {
  title: "Blog",
  description:
    "Artikel praktis tentang website, otomasi n8n, aplikasi mobile, dan biaya proyek digital untuk pemilik bisnis.",
  alternates: { canonical: "/blog/" },
};

export default function BlogPage() {
  return (
    <main>
      <PageHero
        label="06 — Blog"
        title={
          <>
            Catatan praktis
            <br />
            <em>sebelum memulai proyek.</em>
          </>
        }
        desc="Panduan singkat tentang website, otomasi, dan aplikasi untuk pemilik bisnis yang ingin mengambil keputusan dengan tenang."
      />

      <section>
        <div className="project-grid">
          {articles.map((article) => (
            <Link className="project-card" href={`/blog/${article.slug}`} key={article.slug}>
              <div className="project-top">
                <span>{article.category}</span>
                <span>{article.readTime}</span>
              </div>
              <h3>{article.title}</h3>
              <p>{article.description}</p>
              <span className="card-more">Baca artikel ↗</span>
            </Link>
          ))}
        </div>
      </section>
    </main>
  );
}
