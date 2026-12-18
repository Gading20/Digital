import Link from "next/link";
import { defaultWaMessage, waLink } from "../lib/site";

export default function NotFound() {
  return (
    <main>
      <section className="not-found">
        <div className="section-label">Error 404</div>
        <p className="not-found-code">404</p>
        <h1>Halaman ini tidak ditemukan.</h1>
        <p className="page-desc">
          Mungkin tautannya salah ketik atau halaman sudah dipindahkan. Pilih salah satu tujuan di
          bawah.
        </p>
        <div className="actions">
          <Link className="button primary" href="/">
            Kembali ke beranda
          </Link>
          <Link className="button secondary" href="/layanan">
            Lihat layanan
          </Link>
          <a
            className="button secondary"
            href={waLink(defaultWaMessage)}
            target="_blank"
            rel="noopener noreferrer"
          >
            WhatsApp ↗
          </a>
        </div>
      </section>
    </main>
  );
}
