import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import PageHero from "../../../components/page-hero";
import { getService, services, waLink } from "../../../lib/site";

type Params = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return services.map((service) => ({ slug: service.slug }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug } = await params;
  const service = getService(slug);
  if (!service) return {};
  return {
    title: service.title,
    description: service.summary,
    alternates: { canonical: `/layanan/${service.slug}/` },
  };
}

export default async function ServiceDetailPage({ params }: Params) {
  const { slug } = await params;
  const service = getService(slug);
  if (!service) notFound();

  return (
    <main>
      <PageHero
        label={`Layanan — ${service.short}`}
        title={
          <>
            {service.title}
            <br />
            <em>untuk bisnis yang serius.</em>
          </>
        }
        desc={service.intro}
      >
        <a
          className="button primary"
          href={waLink(`Halo Qubix Technologies, saya ingin konsultasi layanan ${service.title}.`)}
          target="_blank"
          rel="noopener noreferrer"
        >
          Konsultasi layanan ini ↗
        </a>
        <Link className="button secondary" href="/paket">
          Lihat paket
        </Link>
      </PageHero>

      <section>
        <div className="fact-row">
          <div>
            <span>Estimasi waktu</span>
            <strong>{service.timeline}</strong>
          </div>
          <div>
            <span>Mulai dari</span>
            <strong>{service.startPrice}</strong>
          </div>
          <div>
            <span>Teknologi</span>
            <strong>{service.stack.slice(0, 2).join(" · ")}</strong>
          </div>
        </div>
      </section>

      <section>
        <div className="two-col">
          <div>
            <div className="section-label">Masalah yang diselesaikan</div>
            <h2 className="block-title">Kalau ini terasa familiar, kita perlu bicara.</h2>
          </div>
          <ul className="check-list">
            {service.problems.map((problem) => (
              <li key={problem}>{problem}</li>
            ))}
          </ul>
        </div>
      </section>

      <section>
        <div className="section-label">Yang Anda dapat</div>
        <h2 className="block-title">Hasil kerja yang bisa langsung dipakai.</h2>
        <div className="deliverables">
          {service.deliverables.map((item, index) => (
            <div className="deliverable" key={item}>
              <span>0{index + 1}</span>
              <p>{item}</p>
            </div>
          ))}
        </div>
      </section>

      <section>
        <div className="two-col">
          <div>
            <div className="section-label">Teknologi</div>
            <h2 className="block-title">Alat yang kami gunakan.</h2>
            <p className="section-intro">
              Dipilih berdasarkan kebutuhan, bukan tren. Semua kode dan akun diserahkan kepada Anda.
            </p>
          </div>
          <div className="tag-row">
            {service.stack.map((tech) => (
              <span className="tag" key={tech}>
                {tech}
              </span>
            ))}
          </div>
        </div>
      </section>

      <section className="cta-section">
        <div className="manifesto">
          <div className="section-label">Langkah berikutnya</div>
          <h2>Ceritakan kebutuhan {service.short.toLowerCase()} Anda.</h2>
          <p>
            Kami akan membalas dengan pertanyaan yang relevan, estimasi waktu, dan rentang biaya
            yang masuk akal.
          </p>
          <div className="actions">
            <a
              className="button primary"
              href={waLink(`Halo Qubix Technologies, saya ingin konsultasi layanan ${service.title}.`)}
              target="_blank"
              rel="noopener noreferrer"
            >
              Hubungi kami ↗
            </a>
            <Link className="button secondary" href="/layanan">
              Layanan lain
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
