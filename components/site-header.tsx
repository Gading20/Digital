import Image from "next/image";
import Link from "next/link";
import logo from "../app/logo.jpeg";
import { defaultWaMessage, navLinks, waLink } from "../lib/site";

export default function SiteHeader() {
  return (
    <header className="site-header">
      <nav className="nav-bar" aria-label="Navigasi utama">
        <Link className="brand" href="/" aria-label="Qubix Technologies — beranda">
          <Image className="brand-logo" src={logo} alt="Qubix Technologies" width={44} height={44} priority />
        </Link>
        <div className="nav-links">
          {navLinks.map((link) => (
            <Link key={link.href} href={link.href}>
              {link.label}
            </Link>
          ))}
        </div>
        <a
          className="nav-cta"
          href={waLink(defaultWaMessage)}
          target="_blank"
          rel="noopener noreferrer"
        >
          Mulai ngobrol ↗
        </a>
        <details className="nav-mobile">
          <summary>Menu</summary>
          <div className="nav-mobile-panel">
            {navLinks.map((link) => (
              <Link key={link.href} href={link.href}>
                {link.label}
              </Link>
            ))}
            <a href={waLink(defaultWaMessage)} target="_blank" rel="noopener noreferrer">
              WhatsApp ↗
            </a>
          </div>
        </details>
      </nav>
    </header>
  );
}
