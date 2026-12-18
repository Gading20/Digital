import type { Metadata } from "next";
import PageHero from "../../components/page-hero";
import { site } from "../../lib/site";

export const metadata: Metadata = {
  title: "Kebijakan Privasi",
  description: "Kebijakan privasi situs Qubix Technologies.",
  alternates: { canonical: "/privasi/" },
};

export default function PrivacyPage() {
  return (
    <main>
      <PageHero
        label="Legal — Privasi"
        title="Kebijakan Privasi"
        desc="Versi singkat dan mudah dibaca. Terakhir diperbarui: 18 Desember 2026."
      />
      <section>
        <article className="prose">
          <h2>Apa yang kami terima</h2>
          <p>
            Formulir kontak di situs ini tidak mengirim data ke server kami. Saat Anda menekan
            tombol kirim, pesan disusun di perangkat Anda lalu dibuka di aplikasi WhatsApp. Data
            yang Anda tulis hanya sampai kepada kami melalui WhatsApp, sesuai kebijakan WhatsApp.
          </p>
          <h2>Bagaimana data digunakan</h2>
          <p>
            Nama, nomor WhatsApp, dan kebutuhan proyek yang Anda kirim digunakan hanya untuk
            membalas pertanyaan dan menyiapkan penawaran. Kami tidak menjual data tersebut kepada
            pihak lain.
          </p>
          <h2>Layanan pihak ketiga</h2>
          <ul>
            <li>WhatsApp (Meta) untuk percakapan dan pengiriman formulir.</li>
            <li>GitHub Pages untuk hosting berkas situs ini.</li>
            <li>Google Fonts untuk memuat huruf situs.</li>
          </ul>
          <h2>Penyimpanan</h2>
          <p>
            Data proyek yang relevan dengan pekerjaan disimpan di perangkat dan penyimpanan kerja
            kami selama diperlukan untuk layanan dan kewajiban hukum. Anda dapat meminta salinan
            atau penghapusan data proyek dengan menghubungi kami.
          </p>
          <h2>Hubungi kami</h2>
          <p>
            Pertanyaan tentang privasi dapat dikirim melalui WhatsApp {site.waDisplay} atau
            halaman kontak.
          </p>
        </article>
      </section>
    </main>
  );
}
