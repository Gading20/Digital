import type { Metadata } from "next";
import Link from "next/link";
import PageHero from "../../components/page-hero";
import { defaultWaMessage, services, waLink } from "../../lib/site";

export const metadata: Metadata = {
  title: "Layanan",
  description:
    "Layanan Qubix Technologies: pembuatan website, aplikasi mobile, software desktop, otomasi n8n, dan desain brand.",
  alternates: { canonical: "/layanan/" },
};

export default function ServicesPage() {
  return (
    <main>
      <PageHero
        label="01 — Layanan"
        title={
          <>
            Lima cara kami membantu
            <br />
            <em>bisnis Anda tumbuh.</em>
          </>
        }
        desc="Setiap layanan bisa berdiri sendiri atau digabung menjadi satu sistem. Mulai dari yang paling mendesak."
      >
        <a className="button primary" href={waLink(defaultWaMessage)} target="_blank" rel="noopener noreferrer">
          Konsultasi gratis ↗
        </a>
        <Link className="button secondary" href="/paket">
          Lihat paket
        </Link>
      </PageHero>

      <section>
        <div className="service-rows">
          {services.map((service, index) => (
            <Link className="service-row" href={`/layanan/${service.slug}`} key={service.slug}>
              <span className="service-index">0{index + 1}</span>
              <span className="service-icon">{service.icon}</span>
              <span className="service-body">
                <h2>{service.title}</h2>
                <p>{service.summary}</p>
              </span>
              <span className="service-meta">
                <span>{service.timeline}</span>
                <span>Mulai {service.startPrice}</span>
              </span>
              <span className="service-arrow">↗</span>
            </Link>
          ))}
        </div>
      </section>
    </main>
  );
}
