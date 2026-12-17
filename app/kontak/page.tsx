import type { Metadata } from "next";
import ContactForm from "../../components/contact-form";
import PageHero from "../../components/page-hero";
import { defaultWaMessage, site, waLink } from "../../lib/site";

export const metadata: Metadata = {
  title: "Kontak",
  description:
    "Hubungi Qubix Technologies untuk konsultasi website, aplikasi mobile, software desktop, otomasi n8n, dan desain brand.",
  alternates: { canonical: "/kontak/" },
};

export default function ContactPage() {
  return (
    <main>
      <PageHero
        label="05 — Kontak"
        title={
          <>
            Ceritakan proyek Anda,
            <br />
            <em>kami bantu petakan.</em>
          </>
        }
        desc="Isi formulir di bawah dan pesan Anda akan diteruskan langsung ke WhatsApp kami. Balasan biasanya di jam kerja."
      />

      <section>
        <div className="contact-grid">
          <ContactForm />
          <aside className="contact-aside">
            <div className="section-label">Kontak langsung</div>
            <h2 className="block-title">Lebih suka langsung chat?</h2>
            <p className="section-intro">
              Kirim pesan lewat WhatsApp dengan format bebas. Sertakan gambaran singkat kebutuhan
              dan estimasi waktu Anda.
            </p>
            <a
              className="button primary"
              href={waLink(defaultWaMessage)}
              target="_blank"
              rel="noopener noreferrer"
            >
              WhatsApp {site.waDisplay} ↗
            </a>
            <div className="contact-facts">
              <div>
                <span>Lokasi</span>
                <strong>{site.location}</strong>
              </div>
              <div>
                <span>Jam kerja</span>
                <strong>Senin–Sabtu, 09.00–18.00 WIB</strong>
              </div>
              <div>
                <span>Respon rata-rata</span>
                <strong>Kurang dari 1 hari kerja</strong>
              </div>
            </div>
          </aside>
        </div>
      </section>
    </main>
  );
}
