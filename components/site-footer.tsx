import Link from "next/link";
import { defaultWaMessage, services, site, waLink } from "../lib/site";

export default function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="footer-grid">
        <div className="footer-brand">
          <strong>{site.name}</strong>
          <p>Partner digital untuk website, aplikasi, software desktop, dan otomasi bisnis.</p>
        </div>
        <div className="footer-col">
          <span className="footer-title">Layanan</span>
          {services.map((service) => (
            <Link key={service.slug} href={`/layanan/${service.slug}`}>
              {service.short}
            </Link>
          ))}
        </div>
        <div className="footer-col">
          <span className="footer-title">Perusahaan</span>
          <Link href="/portofolio">Portofolio</Link>
          <Link href="/paket">Paket</Link>
          <Link href="/blog">Blog</Link>
          <Link href="/tentang">Tentang</Link>
          <Link href="/kontak">Kontak</Link>
        </div>
        <div className="footer-col">
          <span className="footer-title">Kontak</span>
          <a href={waLink(defaultWaMessage)} target="_blank" rel="noopener noreferrer">
            WhatsApp {site.waDisplay}
          </a>
          <span>{site.location}</span>
        </div>
      </div>
      <div className="footer-bottom">
        <span>© 2026 {site.name}</span>
        <span className="footer-legal">
          <Link href="/privasi">Kebijakan Privasi</Link>
          <Link href="/syarat">Syarat &amp; Ketentuan</Link>
        </span>
      </div>
    </footer>
  );
}
