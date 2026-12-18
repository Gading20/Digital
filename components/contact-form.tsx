"use client";

import { useState } from "react";
import { services, waLink } from "../lib/site";

const budgets = [
  "Di bawah Rp 1 juta",
  "Rp 1–5 juta",
  "Rp 5–15 juta",
  "Rp 15–50 juta",
  "Di atas Rp 50 juta",
  "Belum ditentukan",
];

export default function ContactForm() {
  const [sent, setSent] = useState(false);
  const [waUrl, setWaUrl] = useState("");

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const message = [
      `Halo Qubix Technologies, saya ${String(data.get("name") ?? "").trim()}.`,
      `Layanan: ${String(data.get("service") ?? "")}.`,
      `Estimasi budget: ${String(data.get("budget") ?? "")}.`,
      "",
      String(data.get("message") ?? "").trim(),
    ].join("\n");

    const url = waLink(message);
    setWaUrl(url);
    window.open(url, "_blank", "noopener,noreferrer");
    setSent(true);
  }

  return (
    <form className="contact-form" onSubmit={handleSubmit}>
      <div className="field">
        <label htmlFor="name">Nama</label>
        <input id="name" name="name" type="text" required placeholder="Nama Anda" autoComplete="name" />
      </div>
      <div className="field">
        <label htmlFor="service">Layanan</label>
        <select id="service" name="service" required defaultValue="">
          <option value="" disabled>
            Pilih layanan
          </option>
          {services.map((service) => (
            <option key={service.slug} value={service.title}>
              {service.title}
            </option>
          ))}
          <option value="Proyek mahasiswa / kampus">Proyek mahasiswa / kampus</option>
          <option value="Belum tahu / konsultasi">Belum tahu / konsultasi</option>
        </select>
      </div>
      <div className="field">
        <label htmlFor="budget">Estimasi budget</label>
        <select id="budget" name="budget" required defaultValue="">
          <option value="" disabled>
            Pilih rentang budget
          </option>
          {budgets.map((budget) => (
            <option key={budget} value={budget}>
              {budget}
            </option>
          ))}
        </select>
      </div>
      <div className="field">
        <label htmlFor="message">Kebutuhan Anda</label>
        <textarea
          id="message"
          name="message"
          rows={4}
          required
          placeholder="Ceritakan singkat bisnis dan masalah yang ingin diselesaikan."
        />
      </div>
      <button className="button primary" type="submit">
        Kirim lewat WhatsApp ↗
      </button>
      <p className="form-note">
        {sent
          ? "WhatsApp terbuka di tab baru. Jika tidak terbuka, izinkan pop-up lalu coba lagi."
          : "Pesan akan diteruskan ke WhatsApp kami. Tidak ada data yang disimpan di situs ini."}
      </p>
      {sent && waUrl ? (
        <a className="form-fallback" href={waUrl} target="_blank" rel="noopener noreferrer">
          Jika WhatsApp tidak terbuka otomatis, klik di sini ↗
        </a>
      ) : null}
    </form>
  );
}
