"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import logoIcon from "../public/logo-icon.png";

const services = [
  ["01 / 04", "◌", "Website & Web App", "Website profesional dan aplikasi web yang cepat, aman, dan mudah dikembangkan."],
  ["02 / 04", "◇", "Aplikasi Mobile", "Pengalaman mobile yang intuitif untuk iOS dan Android, dari ide sampai rilis."],
  ["03 / 04", "⌁", "Software Desktop", "Sistem desktop yang stabil untuk membantu operasional bisnis berjalan lebih efisien."],
  ["04 / 04", "✦", "Brand & Design", "Identitas visual dan desain produk yang membuat bisnis lebih mudah dipercaya."],
];

const WA = "https://wa.me/6287710341232?text=" + encodeURIComponent("Halo Zunvexa Technologies, saya ingin konsultasi jasa pembuatan website/aplikasi.");

function GridCanvas() {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    let frame = 0;
    const resize = () => { canvas.width = innerWidth * devicePixelRatio; canvas.height = innerHeight * devicePixelRatio; canvas.style.width = `${innerWidth}px`; canvas.style.height = `${innerHeight}px`; };
    resize(); addEventListener("resize", resize);
    const dots = Array.from({ length: 75 }, () => ({ x: Math.random(), y: Math.random(), speed: Math.random() * .00025 + .00004 }));
    const draw = (time: number) => {
      const { width: w, height: h } = canvas; 
      ctx.clearRect(0, 0, w, h); 
      ctx.strokeStyle = "rgba(199,243,107,.07)"; 
      ctx.lineWidth = devicePixelRatio;
      for (let y = -h; y < h * 2; y += 100 * devicePixelRatio) { 
        ctx.beginPath(); 
        ctx.moveTo(0, y + Math.sin(time / 3000) * 8); 
        ctx.lineTo(w, y + w * .34); 
        ctx.stroke(); 
      }
      dots.forEach((dot) => { 
        dot.y -= dot.speed; 
        if (dot.y < 0) dot.y = 1; 
        ctx.fillStyle = "rgba(199,243,107,.45)"; 
        ctx.beginPath(); 
        ctx.arc(dot.x * w, dot.y * h, 1.2 * devicePixelRatio, 0, Math.PI * 2); 
        ctx.fill(); 
      });
      frame = requestAnimationFrame(draw);
    };
    frame = requestAnimationFrame(draw); return () => { cancelAnimationFrame(frame); removeEventListener("resize", resize); };
  }, []);
  return <canvas ref={ref} className="webgl" />;
}

export default function Home() {
  return <><GridCanvas /><div className="wrap">
    <nav><a className="brand" href="#top"><Image className="brand-logo" src={logoIcon} alt="Logo Zunvexa Technologies" width={40} height={40} priority /><span className="brand-text"><strong>ZUNVEXA</strong><small>TECHNOLOGIES</small></span></a><div className="nav-links"><a href="#layanan">Layanan</a><a href="#cara-kerja">Cara kerja</a><a href="#tentang">Tentang kami</a></div><a className="nav-cta" href={WA} target="_blank" rel="noopener noreferrer">Mulai ngobrol ↗</a></nav>
    <main id="top"><section className="hero"><div className="hero-copy"><div className="eyebrow"><i /> PARTNER DIGITAL UNTUK BISNIS MASA DEPAN</div><h1>Bangun bisnis.<br /><em>Bergerak lebih jauh.</em></h1><p className="hero-desc">Kami membantu bisnis tumbuh lewat strategi, desain, dan teknologi yang bekerja lebih cerdas — bukan sekadar terlihat bagus.</p><div className="actions"><a className="button primary" href="#layanan">Jelajahi layanan ↗</a><a className="button secondary" href="#tentang">Kenali Nova</a></div></div><div className="hero-orbit"><span className="orb-dot" /></div></section>
      <div className="ticker"><span><b>✦</b> Strategic thinking</span><span><b>✦</b> Human-centered design</span><span><b>✦</b> Digital technology</span><span>01 / 03</span></div>
      <section id="layanan"><div className="section-label">01 — Yang kami kerjakan</div><div className="section-heading"><h2>Ide besar perlu sistem yang tepat.</h2><p className="section-intro">Dari titik pertama hingga hasil nyata, kami hadir sebagai partner yang memahami bisnis Anda.</p></div><div className="cards">{services.map(([num, icon, title, text]) => <article className="card" key={num}><div className="card-num">{num}</div><div className="card-icon">{icon}</div><h3>{title}</h3><p>{text}</p></article>)}</div></section>
      <section id="cara-kerja"><div className="manifesto"><div className="section-label">02 — Cara kami berpikir</div><h2>Kami tidak hanya membuat sesuatu. Kami membuatnya berarti.</h2><p>Setiap keputusan dimulai dari pemahaman yang dalam. Tentang bisnis, manusia, dan kemungkinan yang belum terlihat.</p></div></section>
      <section id="tentang"><div className="section-label">03 — Mulai dari sini</div><div className="section-heading"><h2>Siap membawa bisnis ke level berikutnya?</h2><div><p className="section-intro">Ceritakan tantangan Anda. Kami akan membantu menemukan langkah terbaik.</p><a className="button primary" href={WA} target="_blank" rel="noopener noreferrer">Hubungi kami ↗</a></div></div></section></main>
    <footer><span>© 2026 <strong>ZUNVEXA TECHNOLOGIES</strong></span><span>Jakarta — Indonesia</span><span>Instagram &nbsp; LinkedIn</span></footer>
  </div></>;
}
