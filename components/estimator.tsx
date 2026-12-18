"use client";

import Link from "next/link";
import { useState } from "react";
import { estimateAddons, estimateServices, formatJuta } from "../lib/estimator";
import { waLink } from "../lib/site";

export default function Estimator() {
  const [serviceId, setServiceId] = useState(estimateServices[0].id);
  const [addonIds, setAddonIds] = useState<string[]>([]);

  const service = estimateServices.find((item) => item.id === serviceId) ?? estimateServices[0];
  const selectedAddons = estimateAddons.filter((item) => addonIds.includes(item.id));
  const low = service.price + selectedAddons.reduce((sum, item) => sum + item.price, 0);
  const high = low * 1.2;

  function toggleAddon(id: string) {
    setAddonIds((current) =>
      current.includes(id) ? current.filter((item) => item !== id) : [...current, id],
    );
  }

  const message = [
    "Halo Qubix Technologies, saya mendapat estimasi dari kalkulator:",
    `Layanan: ${service.label}`,
    `Tambahan: ${selectedAddons.length ? selectedAddons.map((item) => item.label).join(", ") : "tidak ada"}`,
    `Perkiraan biaya: ${formatJuta(low)} – ${formatJuta(high)}`,
    "",
    "Mohon info penawaran dan langkah berikutnya.",
  ].join("\n");

  return (
    <div className="estimator">
      <div className="estimator-options">
        <fieldset>
          <legend>Jenis proyek</legend>
          <div className="chip-group" role="group" aria-label="Jenis proyek">
            {estimateServices.map((item) => (
              <button
                key={item.id}
                type="button"
                className={`chip${item.id === serviceId ? " chip-active" : ""}`}
                aria-pressed={item.id === serviceId}
                onClick={() => setServiceId(item.id)}
              >
                {item.label}
              </button>
            ))}
          </div>
        </fieldset>
        <fieldset>
          <legend>Fitur tambahan (opsional)</legend>
          <div className="chip-group" role="group" aria-label="Fitur tambahan">
            {estimateAddons.map((item) => {
              const active = addonIds.includes(item.id);
              return (
                <button
                  key={item.id}
                  type="button"
                  className={`chip${active ? " chip-active" : ""}`}
                  aria-pressed={active}
                  onClick={() => toggleAddon(item.id)}
                >
                  {item.label}
                  <small>+{formatJuta(item.price)}</small>
                </button>
              );
            })}
          </div>
        </fieldset>
      </div>

      <aside className="estimator-result" aria-live="polite">
        <div className="section-label">Estimasi awal</div>
        <p className="estimate-range">
          {formatJuta(low)} – {formatJuta(high)}
        </p>
        <p className="estimate-note">
          Angka ini gambaran kasar dari {service.label.toLowerCase()}. Harga pasti ditentukan
          setelah sesi discovery. Domain, hosting, dan biaya pihak ketiga dihitung terpisah.
        </p>
        <a className="button primary" href={waLink(message)} target="_blank" rel="noopener noreferrer">
          Kirim estimasi ke WhatsApp ↗
        </a>
        <p className="estimate-note">
          Mahasiswa? <Link href="/paket#mahasiswa">Lihat paket khusus mahasiswa</Link>.
        </p>
      </aside>
    </div>
  );
}
