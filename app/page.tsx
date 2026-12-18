import Link from "next/link";
import { articles } from "../lib/articles";
import { faq, process, projects, services, site, testimonials } from "../lib/site";

export default function Home() {
  return (
    <main id="top">
      <section className="hero">
        <div className="hero-copy">
          <div className="eyebrow">
            <i /> PARTNER DIGITAL UNTUK BISNIS MASA DEPAN
          </div>
          <h1>
            Bangun bisnis.
            <br />
            <em>Bergerak lebih jauh.</em>
          </h1>
          <p className="hero-desc">
            Kami membantu bisnis tumbuh lewat strategi, desain, dan teknologi yang bekerja lebih
            cerdas — bukan sekadar terlihat bagus.
          </p>
          <div className="actions">
            <Link className="button primary" href="/layanan">
              Jelajahi layanan ↗
            </Link>
            <Link className="button secondary" href="/portofolio">
              Lihat portofolio
            </Link>
          </div>
        </div>
        <div className="hero-orbit">
          <span className="orb-dot" />
        </div>
      </section>

      <div className="ticker">
        <span><b>✦</b> Website</span>
        <span><b>✦</b> Mobile App</span>
        <span><b>✦</b> Desktop</span>
        <span><b>✦</b> Otomasi n8n</span>
        <span><b>✦</b> Brand &amp; Design</span>
      </div>

      <section id="layanan">
        <div className="section-label">01 — Yang kami kerjakan</div>
        <div className="section-heading">
          <h2>Ide besar perlu sistem yang tepat.</h2>
          <p className="section-intro">
            Dari titik pertama hingga hasil nyata, kami hadir sebagai partner yang memahami
            bisnis Anda.
          </p>
        </div>
        <div className="cards cards-five">
          {services.map((service, index) => (
            <Link className="card card-link" href={`/layanan/${service.slug}`} key={service.slug}>
              <div className="card-num">0{index + 1} / 0{services.length}</div>
              <div className="card-icon">{service.icon}</div>
              <h3>{service.title}</h3>
              <p>{service.summary}</p>
              <span className="card-more">Pelajari layanan ↗</span>
            </Link>
          ))}
        </div>
      </section>

      <section id="cara-kerja">
        <div className="section-label">02 — Cara kami bekerja</div>
        <div className="section-heading">
          <h2>Proses yang jelas, tanpa kejutan.</h2>
          <p className="section-intro">
            Anda tahu apa yang dikerjakan, kapan diuji, dan bagaimana hasilnya diserahkan.
          </p>
        </div>
        <div className="steps">
          {process.map((item) => (
            <article className="step" key={item.step}>
              <span className="step-num">{item.step}</span>
              <h3>{item.title}</h3>
              <p>{item.desc}</p>
            </article>
          ))}
        </div>
      </section>

      <section id="portofolio">
        <div className="section-label">03 — Portofolio</div>
        <div className="section-heading">
          <h2>Contoh pekerjaan yang pernah kami rancang.</h2>
          <p className="section-intro">
            Masalah bisnis dipetakan dulu, lalu solusi digital dibangun dan diuji bersama tim Anda.
          </p>
        </div>
        <div className="project-grid">
          {projects.slice(0, 3).map((project) => (
            <Link className="project-card" href={`/portofolio/${project.slug}`} key={project.slug}>
              <div className="project-top">
                <span>{project.category}</span>
                <span>{project.year}</span>
              </div>
              <h3>{project.title}</h3>
              <p>{project.summary}</p>
              <span className="card-more">Baca studi kasus ↗</span>
            </Link>
          ))}
        </div>
        <div className="center-action">
          <Link className="button secondary" href="/portofolio">
            Lihat semua portofolio
          </Link>
        </div>
      </section>

      <section id="testimoni">
        <div className="neon-rule" aria-hidden="true" />
        <div className="section-label">04 — Kata klien</div>
        <div className="section-heading">
          <h2>Yang mereka rasakan setelah bekerja sama.</h2>
        </div>
        <div className="quote-grid">
          {testimonials.map((item) => (
            <figure className="quote-card" key={item.name}>
              <blockquote>“{item.quote}”</blockquote>
              <figcaption>
                <strong>{item.name}</strong>
                <span>{item.role}</span>
              </figcaption>
            </figure>
          ))}
        </div>
      </section>

      <section id="artikel">
        <div className="section-label">05 — Artikel</div>
        <div className="section-heading">
          <h2>Bacaan singkat sebelum memulai proyek.</h2>
          <p className="section-intro">
            Panduan praktis tentang website, otomasi, dan biaya — ditulis untuk pemilik bisnis,
            bukan untuk sesama programmer.
          </p>
        </div>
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
        <div className="center-action">
          <Link className="button secondary" href="/blog">
            Semua artikel
          </Link>
        </div>
      </section>

      <section id="faq">
        <div className="section-label">06 — Pertanyaan umum</div>
        <div className="section-heading">
          <h2>Hal yang biasanya ditanyakan sebelum mulai.</h2>
        </div>
        <div className="faq">
          {faq.map((item) => (
            <details key={item.q}>
              <summary>{item.q}</summary>
              <p>{item.a}</p>
            </details>
          ))}
        </div>
      </section>

      <section id="tentang" className="cta-section">
        <div className="section-label">07 — Mulai dari sini</div>
        <div className="section-heading">
          <h2>Siap membawa bisnis ke level berikutnya?</h2>
          <div>
            <p className="section-intro">
              Ceritakan tantangan Anda. Kami akan membantu menemukan langkah terbaik.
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
        </div>
      </section>
      <span className="sr-only">{site.name}</span>
    </main>
  );
}
