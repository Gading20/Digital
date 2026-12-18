export type EstimateOption = { id: string; label: string; price: number };

export const estimateServices: EstimateOption[] = [
  { id: "website", label: "Website / Landing Page", price: 3.5 },
  { id: "mobile", label: "Aplikasi Mobile", price: 15 },
  { id: "desktop", label: "Software Desktop", price: 20 },
  { id: "n8n", label: "Otomasi n8n", price: 1.5 },
  { id: "design", label: "Brand & Design", price: 4 },
];

export const estimateAddons: EstimateOption[] = [
  { id: "pages", label: "Halaman / layar tambahan", price: 0.8 },
  { id: "copy", label: "Copywriting profesional", price: 1.5 },
  { id: "cms", label: "Blog / CMS", price: 2 },
  { id: "lang", label: "Multi-bahasa", price: 1.5 },
  { id: "auth", label: "Login & hak akses", price: 3.5 },
  { id: "dashboard", label: "Dashboard admin", price: 4 },
  { id: "api", label: "Integrasi API / pembayaran", price: 3 },
  { id: "n8n", label: "Otomasi n8n lanjutan", price: 2 },
];

export function formatJuta(value: number) {
  const rounded = Math.round(value * 10) / 10;
  return `Rp ${rounded.toLocaleString("id-ID", { maximumFractionDigits: 1 })} jt`;
}
