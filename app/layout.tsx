import type { Metadata, Viewport } from "next";
import { DM_Mono, Manrope } from "next/font/google";
import "./globals.css";
import GridCanvas from "../components/grid-canvas";
import SiteFooter from "../components/site-footer";
import SiteHeader from "../components/site-header";
import WhatsAppFloat from "../components/whatsapp-float";
import { SITE_URL, site } from "../lib/site";
import logo from "./logo.jpeg";

const manrope = Manrope({ subsets: ["latin"], variable: "--font-manrope" });
const dmMono = DM_Mono({ subsets: ["latin"], weight: ["400", "500"], variable: "--font-mono" });

const description =
  "Qubix Technologies membantu bisnis tumbuh lewat website, aplikasi mobile, software desktop, otomasi n8n, dan desain brand.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: `${site.name} — Solusi Digital untuk Bisnis`,
    template: `%s — ${site.name}`,
  },
  description,
  keywords: [
    "jasa pembuatan website",
    "jasa aplikasi mobile",
    "software desktop",
    "otomasi n8n",
    "digital agency Indonesia",
  ],
  openGraph: {
    type: "website",
    locale: "id_ID",
    url: SITE_URL,
    siteName: site.name,
    title: `${site.name} — Solusi Digital untuk Bisnis`,
    description,
    images: [{ url: logo.src.replace(/^\/Digital/, ""), width: 512, height: 512, alt: site.name }],
  },
  twitter: {
    card: "summary",
    title: `${site.name} — Solusi Digital untuk Bisnis`,
    description,
    images: [logo.src.replace(/^\/Digital/, "")],
  },
  alternates: { canonical: "/" },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#07080b",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    name: site.name,
    description,
    url: SITE_URL,
    image: `${SITE_URL}${logo.src.replace(/^\/Digital/, "")}`,
    areaServed: "ID",
    address: { "@type": "PostalAddress", addressLocality: "Jakarta", addressCountry: "ID" },
    telephone: `+${site.waNumber}`,
    makesOffer: [
      "Website & Web App",
      "Aplikasi Mobile",
      "Software Desktop",
      "Otomasi n8n",
      "Brand & Design",
    ].map((name) => ({ "@type": "Offer", itemOffered: { "@type": "Service", name } })),
  };

  return (
    <html lang="id">
      <body suppressHydrationWarning className={`${manrope.variable} ${dmMono.variable}`}>
        <a className="skip-link" href="#konten">
          Lewati ke konten
        </a>
        <GridCanvas />
        <div className="wrap">
          <SiteHeader />
          <div id="konten" tabIndex={-1}>
            {children}
          </div>
          <SiteFooter />
        </div>
        <WhatsAppFloat />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </body>
    </html>
  );
}
