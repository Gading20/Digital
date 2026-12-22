import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import PageHero from "../../../components/page-hero";
import ReadingProgress from "../../../components/reading-progress";
import { articles, getArticle } from "../../../lib/articles";
import { SITE_URL, waLink } from "../../../lib/site";

type Params = { params: Promise<{ slug: string }> };

const dateFormat = new Intl.DateTimeFormat("id-ID", { day: "numeric", month: "long", year: "numeric" });

export function generateStaticParams() {
  return articles.map((article) => ({ slug: article.slug }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug } = await params;
  const article = getArticle(slug);
  if (!article) return {};
  return {
    title: article.title,
    description: article.description,
    alternates: { canonical: `/blog/${article.slug}/` },
    openGraph: {
      type: "article",
      title: article.title,
      description: article.description,
      publishedTime: article.date,
    },
  };
}

export default async function ArticlePage({ params }: Params) {
  const { slug } = await params;
  const article = getArticle(slug);
  if (!article) notFound();

  const others = articles.filter((item) => item.slug !== article.slug).slice(0, 2);
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: article.title,
    description: article.description,
    datePublished: article.date,
    inLanguage: "id",
    mainEntityOfPage: `${SITE_URL}/blog/${article.slug}/`,
    author: { "@type": "Organization", name: "QUBIX TECHNOLOGIES" },
  };

  return (
    <main>
      <ReadingProgress />
      <PageHero
        label={`${article.category} — ${dateFormat.format(new Date(article.date))} · ${article.readTime}`}
        title={article.title}
        desc={article.description}
      />

      <section>
        <article className="prose">
          {article.blocks.map((block, index) => {
            if (block.type === "h2") return <h2 key={index}>{block.text}</h2>;
            if (block.type === "ul") {
              return (
                <ul key={index}>
                  {block.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              );
            }
            return <p key={index}>{block.text}</p>;
          })}
        </article>
      </section>

      <section className="cta-section">
        <div className="manifesto">
          <div className="section-label">Butuh bantuan menerapkan ini?</div>
          <h2>Kami bantu petakan langkah paling masuk akal untuk bisnis Anda.</h2>
          <p>Konsultasi awal gratis lewat WhatsApp. Ceritakan kondisi dan kendala saat ini.</p>
          <div className="actions">
            <a
              className="button primary"
              href={waLink(`Halo Qubix Technologies, saya membaca artikel "${article.title}" dan ingin konsultasi.`)}
              target="_blank"
              rel="noopener noreferrer"
            >
              Konsultasi lewat WhatsApp ↗
            </a>
            <Link className="button secondary" href="/blog">
              Artikel lain
            </Link>
          </div>
        </div>
      </section>

      <section>
        <div className="section-label">Baca juga</div>
        <div className="project-grid project-grid-two">
          {others.map((item) => (
            <Link className="project-card" href={`/blog/${item.slug}`} key={item.slug}>
              <div className="project-top">
                <span>{item.category}</span>
                <span>{item.readTime}</span>
              </div>
              <h3>{item.title}</h3>
              <p>{item.description}</p>
              <span className="card-more">Baca artikel ↗</span>
            </Link>
          ))}
        </div>
      </section>

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
    </main>
  );
}
