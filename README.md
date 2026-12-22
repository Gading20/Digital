# QUBIX TECHNOLOGIES — Digital Service Website

Website layanan digital untuk bisnis: pembuatan website, aplikasi mobile, software desktop, otomasi n8n, dan brand design.

## Stack

- Next.js 15 (App Router, static export)
- React 19
- TypeScript
- CSS (custom properties, tanpa framework CSS)

## Menjalankan

```bash
npm install
npm run dev
```

Buka http://localhost:3000

## Build produksi

```bash
npm run build
npm start
```

Build produksi memakai folder `.next`, sedangkan `npm run dev` memakai `.next-dev`, sehingga keduanya tidak saling menimpa.

## Deploy (GitHub Pages)

```powershell
npm run build
New-Item -ItemType File -Force out\.nojekyll
cd out
git init
git add -A
git commit -m "deploy: update"
git branch -M gh-pages
git remote add origin https://github.com/Gading20/Digital.git
git push -f origin gh-pages
```

Situs live: https://gading20.github.io/Digital/

## Struktur

```
app/
  layout.tsx           # root layout, font, metadata, header/footer, JSON-LD
  page.tsx             # beranda
  layanan/             # daftar layanan + [slug] detail
  portofolio/          # daftar proyek + [slug] studi kasus
  paket/               # paket harga
  tentang/             # tentang perusahaan
  kontak/              # form kontak ke WhatsApp
  blog/                # daftar artikel + [slug] artikel SEO
  privasi/             # kebijakan privasi
  syarat/              # syarat & ketentuan
  not-found.tsx        # halaman 404 custom
  sitemap.ts           # sitemap.xml
  robots.ts            # robots.txt
  globals.css          # styling global
  icon.png             # favicon
  logo.jpeg            # logo brand lengkap (tanpa crop)
components/            # header, footer, canvas, form, tombol WhatsApp
lib/site.ts            # data layanan, paket, perawatan, n8n, portofolio, FAQ, testimoni
lib/articles.ts        # konten artikel blog
lib/estimator.ts       # harga dasar kalkulator estimasi biaya
design.md              # referensi sistem desain
```

## Konten yang perlu diganti dengan data asli

- `lib/site.ts` → `testimonials`: nama dan pernyataan klien saat ini adalah contoh.
- `lib/site.ts` → `packages`: rentang harga adalah titik awal, sesuaikan dengan tarif Anda.
- `lib/site.ts` → `studentPackages`: harga khusus mahasiswa dan organisasi kampus, sesuaikan bila perlu.
- `lib/site.ts` → `automationPackages` dan `carePlans`: harga paket n8n dan perawatan bulanan masih contoh.
- `lib/estimator.ts`: harga dasar kalkulator estimasi, samakan dengan tarif final Anda.
- `lib/articles.ts`: artikel contoh; ganti atau tambah sesuai pengalaman nyata.
- `lib/site.ts` → `projects`: berisi 7 proyek nyata dari repo GitHub `Gading20` (Lancarwijaya Pool, Sistem Akademik SMK Nurul Ulum, Modul Ajar Digital, Website SMK Nurul Ulum, Jahitln, Absensi Siswa, Arnes Travel). Perbarui data di sini bila ada perubahan proyek.
- `public/portofolio/`: gambar sampul proyek hasil optimasi dari aset repo masing-masing. Ganti bila ada screenshot terbaru.
- `lib/site.ts` → `site.waNumber`: nomor WhatsApp aktif.

## Kontak

WhatsApp: 0877 1034 1232
