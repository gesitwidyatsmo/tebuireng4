# 04 — Arsitektur Teknis & Konvensi Kode

## 1. Stack
| Lapisan | Pilihan |
|---|---|
| Framework | **Next.js (App Router, versi stabil terbaru)** + **TypeScript** (strict) |
| Styling | **Tailwind CSS v4** (token di `globals.css` via `@theme`, lihat `01-design-system.md`) |
| Ikon | `lucide-react` |
| Font | `next/font/google`: Plus Jakarta Sans, Inter, Noto Naskh Arabic |
| Konten statis | Data TypeScript di `src/data/`; tahap lanjut dengan **Role Admin** (pilihan: Git/Headless CMS + rebuild statis, atau migrasi parsial ke server/SSR + Database + Auth — diputuskan sebelum implementasi Admin) |
| Build | `output: 'export'` (static) pada fase awal — `images: { unoptimized: true }` atau loader statis; siapkan gambar WebP/AVIF sendiri *(catatan: jika `/admin` dibangun langsung di aplikasi Next.js dengan runtime DB, perlu evaluasi melepas `output: 'export'` atau memisahkan admin API/CMS)* |
| Hosting | **Cloudflare Pages** (preview per branch); DNS `tebuireng4.com` dipindah saat launch |
| Analytics | GA4 (+ Meta Pixel opsional) — event `click_daftar_psb`, `click_whatsapp`, `view_biaya` |
| Package manager | `npm` (konsisten, commit `package-lock.json`) |

Scaffold awal:
```powershell
npx create-next-app@latest . --ts --tailwind --eslint --app --src-dir --import-alias "@/*" --use-npm
npm i lucide-react clsx tailwind-merge
```

## 2. Struktur Folder
```
src/
  app/
    layout.tsx            # font, metadata default, Navbar, Footer, MobileActionBar
    page.tsx              # Beranda
    psb/page.tsx
    jenjang/[unit]/page.tsx   # generateStaticParams: smpit, smait, salaf
    profil/page.tsx
    kontak/page.tsx
    globals.css
    sitemap.ts  robots.ts
  components/
    ui/                   # Button, Card, Badge, Container, Section, Accordion
    layout/               # Navbar, MobileMenu, Footer, MobileActionBar
    sections/             # Hero, TrustBar, UnitCards, WhyUs, DailyTimeline, FeeSection, StepFlow, FAQ, ClosingCTA
    shared/               # StatusPSBBadge, FeeCard, FeeTable, ArchFrame, GeoPattern, PlaceholderImage, WhatsAppButton
  data/
    site.ts               # nama, alamat, sosmed, NSPP, legalitas
    contacts.ts           # WA resmi + panitia
    units.ts              # SMPIT/SMAIT/Salaf: slug, nama, usia, fokus, legalitas
    ppdb.ts               # tahun ajaran, gelombang (Date ISO), syarat, rekening, URL portal
    fees.ts               # rincian biaya per unit, syahriyah, ketentuan
    schedule.ts           # jadwal harian/mingguan/tahunan
    faq.ts
  lib/
    fees.ts               # hitungTotal(), estimasiTahunPertama(), formatRupiah()
    ppdb.ts               # getStatusGelombang(now) -> 'akan-dibuka' | 'dibuka' | 'ditutup' + sisa hari
    links.ts              # waLink(pesan), psbFormUrl(source)
    cn.ts                 # clsx + tailwind-merge
public/
  images/                 # foto (WebP/AVIF), placeholder
  brand/                  # logo SVG, favicon, og-image
docs/                     # dokumentasi proyek (file ini)
```

## 3. Model Data (contoh tipe)
```ts
// src/data/fees.ts
export type UnitSlug = 'smpit' | 'smait' | 'salaf';
export interface FeeItem { label: string; amount: Partial<Record<UnitSlug, number>>; note?: string; }
export const FEE_ITEMS: FeeItem[] = [ /* dari docs/02-content-data.md §5 */ ];
export const BROCHURE_TOTAL: Record<UnitSlug, number> = { smpit: 4_600_000, smait: 4_935_000, salaf: 3_225_000 };
export const SYAHRIYAH_PER_BULAN = 900_000;
export const BULAN_PER_TAHUN = 12; // ⚠️ konfirmasi
export const BIAYA_PENDAFTARAN = 180_000;

// src/data/ppdb.ts
export interface Gelombang { nama: string; daftarMulai: string; daftarSelesai: string; tes: string; pengumuman: string; daftarUlang?: { mulai: string; selesai: string } | null; }
export const PSB_FORM_URL = 'https://psbtebuireng4.com/formulir';
export const PSB_STATUS_URL = 'https://psbtebuireng4.com/status';

// Rencana struktur pengaturan tampilan Hero untuk Role Admin (src/data/site.ts -> nantinya dapat di-override dari CMS/DB)
export type HeroDisplayMode = 'psb' | 'profil';
export interface HeroDisplaySettings {
  mode: HeroDisplayMode;          // 'psb' (default saat ini) vs 'profil' (usulan profil pondok)
  showPsbBadge: boolean;          // toggle StatusPSBBadge
  eyebrowText: string;            // contoh: "PSB Tahun Ajaran 2027/2028" vs "Pondok Pesantren · Indragiri Hulu, Riau"
  primaryCtaMode: 'psb' | 'profil';
}
```
Aturan:
- **Total biaya dihitung** dari `FEE_ITEMS`. Jika ≠ `BROCHURE_TOTAL`, `console.warn` saat build (jangan diam-diam).
- Tanggal disimpan ISO (`2027-01-04`), diformat dengan `Intl.DateTimeFormat('id-ID')`, zona **Asia/Jakarta** (WIB).
- Rupiah: `Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', maximumFractionDigits: 0 })`.
- Field ⚠️ belum terkonfirmasi boleh `null` → UI menampilkan "Segera diumumkan".
- Karena static export, status gelombang dihitung **di client** (komponen kecil `'use client'`) atau rebuild terjadwal; default render server = teks netral.

## 4. Konvensi Kode
- Server Components by default; `'use client'` hanya untuk menu mobile, tab biaya, status badge, action bar.
- Komponen: PascalCase, satu komponen per file, props bertipe eksplisit.
- Styling: utility Tailwind; varian dengan helper `cn()`; jangan inline style kecuali nilai dinamis.
- Tidak ada teks/angka bisnis di komponen — ambil dari `src/data`.
- Link eksternal: `target="_blank" rel="noopener noreferrer"` + ikon ↗ + label aksesibel.
- Gambar: selalu `width`/`height` atau `aspect-*`; hero `priority`/`fetchpriority="high"`, lainnya `loading="lazy"`.
- Lint & format: ESLint (next) + Prettier; `npm run build` harus lolos tanpa error sebelum commit.

## 5. SEO
- `metadata` per halaman (title ≤ 60 karakter, description ≤ 155), `alternates.canonical`, Open Graph image 1200×630.
- Pola title: `{Halaman} | Pondok Pesantren Tebuireng 4 Al-Ishlah`.
- JSON-LD: `EducationalOrganization` (beranda), `School` per unit, `FAQPage` (/psb), `BreadcrumbList`.
- Kata kunci lokal: "pesantren Indragiri Hulu", "pondok pesantren Riau", "SMAIT Indragiri Hulu", "PSB Tebuireng 4".
- `sitemap.ts`, `robots.ts`, `lang="id"`.
- Saat launch: redirect URL penting dari website lama (jika ada) agar tidak 404.

## 6. Anggaran Performa
| Metrik | Target |
|---|---|
| LCP (mobile 4G) | ≤ 2,5 dtk |
| CLS | ≤ 0,1 |
| INP | ≤ 200 ms |
| JS first load per halaman | ≤ 120 KB gzip |
| Gambar hero | ≤ 180 KB (AVIF/WebP) |
| Lighthouse mobile | ≥ 90 di semua kategori |

## 7. Deploy
1. Repo Git → hubungkan ke Cloudflare Pages (build `npm run build`, output `out`).
2. Preview di `*.pages.dev` untuk review klien.
3. Launch: setelah akses Niagahoster pulih → arahkan DNS `tebuireng4.com` & `www` ke Cloudflare Pages (atau pindahkan nameserver ke Cloudflare). Domain berlaku s.d. 28 Juni 2028.
4. Jangan mengganggu `psbtebuireng4.com` (domain & DNS terpisah, dikelola pihak lain).

## 8. Uji Sebelum Rilis
- [ ] Semua link "Daftar" menuju `psbtebuireng4.com/formulir?utm_source=website&utm_medium=cta` dan berfungsi
- [ ] Link WA format `https://wa.me/62…` terbuka di HP
- [ ] Uji di Android low-end (Chrome) & iPhone (Safari), lebar 360px
- [ ] Lighthouse mobile ≥ 90 · axe/WAVE tanpa error kritis
- [ ] Angka biaya & tanggal cocok dengan `docs/02-content-data.md`
- [ ] Tidak ada placeholder `TODO(data)` yang tampil di produksi tanpa sengaja
