# 05 — Roadmap & Checklist Tugas

**Tanggal kunci:** Gelombang I dibuka **4 Jan 2027** · Gelombang II dibuka **3 Apr 2027**.

## Fase 0 — Persiapan (Des 2026)
- [x] Konsep UI/UX & design system
- [x] Audit brosur + sistem PSB lama
- [x] Brief perbaikan untuk pengelola PSB (`reference/brief_perbaikan_psb.md`)
- [x] Dokumen panduan proyek
- [ ] **Klien:** kirim brief ke pengelola PSB (tenggat perbaikan 31 Des)
- [ ] **Klien:** pulihkan akses akun Niagahoster (tebuireng4.com)
- [ ] **Klien:** konfirmasi sisa data ⚠️ di `02-content-data.md` *(nomor WA utama & Ikhsan sudah dikonfirmasi)*
- [ ] **Klien:** minta logo vektor ke desainer brosur

## Fase 1 — Website MVP (target sebelum 4 Jan 2027)
- [x] Scaffold Next.js + Tailwind v4 + font + token warna
- [x] Komponen UI dasar: Button, Card, Badge, Container, Section, Accordion
- [x] Layout: Navbar (desktop + mobile sheet), Footer, MobileActionBar
- [x] File data: `site`, `contacts`, `units`, `ppdb`, `fees`, `schedule`, `faq` + helper `lib/`
- [x] Beranda (section 1–6, 9–12; sembunyikan 7–8 jika data belum ada)
- [x] Halaman `/psb` (jadwal, biaya, syarat, alur, offline, pindahan, FAQ)
- [x] Landing `/jenjang/smpit|smait|salaf`
- [x] `/profil` ringkas, `/kontak`
- [x] SEO dasar (metadata, OG image, sitemap, robots, JSON-LD)
- [x] GA4 + event klik Daftar/WA
- [x] Audit aksesibilitas (`axe-core`: 0 pelanggaran di 8 rute) & Lighthouse (Accessibility/Best Practices/SEO **100**, CLS **0**, LCP mobile `/` `2.4s`, `/psb` `1.0s`)
- [ ] Uji langsung di perangkat mobile nyata (Android & iPhone fisik)
- [x] Deploy preview Vercel (`https://tebuireng4.vercel.app/`) & audit browser 360px/1280px
- [ ] Review klien → launch domain `tebuireng4.com` (Cloudflare Pages / Vercel saat DNS siap)

**Rencana cadangan:** jika aset/data belum siap, rilis minimal **halaman `/psb`** + Beranda ringkas.

## Fase 1b — Penyempurnaan Profil, Opsi A & Persiapan Admin (Des 2026–Mar 2027)
- [x] **Rebalancing Beranda (Opsi A — Seimbang):**
  - [x] Pertahankan eyebrow Hero saat ini (`PSB Tahun Ajaran 2027/2028`), namun rapikan konfigurasi Hero agar siap dikendalikan preset (`mode: 'psb' | 'profil'`) oleh Role Admin nantinya
  - [x] Tambah section ringkas **Profil & Sejarah Pondok** di Beranda (link ke `/profil`)
  - [x] Ringkas porsi PSB di Beranda menjadi 1 section Info PSB (menggantikan rincian biaya penuh & 4 langkah teknis di Beranda; detail penuh tetap di `/psb`)
  - [x] Fokuskan FAQ Beranda ke pertanyaan umum pondok & sekolah, serta sesuaikan CTA penutup & `MobileActionBar` agar seimbang
- [ ] **Halaman Profil & Kepesantrenan:**
  - [ ] Tambah profil Pengasuh Pondok & Kepala Unit (SMPIT, SMAIT, Salaf) di `/profil` (setelah data diterima)
  - [x] Bangun `/kepesantrenan` (jadwal lengkap, Madrasah Diniyah, tradisi pesantren, program & fasilitas) *(catatan aturan penjengukan/HP menunggu data klien)*
  - [x] Bangun `/profil/legalitas` (SK, NPSN, akreditasi per unit, NSPP, izin Kemenag)
  - [x] Bangun `/galeri` (masonry ala Pinterest, filter kategori, & popup fullscreen) terpisah dari `/kabar`
  - [x] Siapkan `/kabar` & `/kabar/[slug]` dengan struktur berita/pengumuman/prestasi/agenda *(prestasi & berita terbaru menunggu data klien)*
- [ ] Sesi foto & video (shot list di bawah) → ganti semua placeholder
- [ ] Section Prestasi, Alumni, Testimoni
- [ ] Evaluasi data GA4 Gelombang I → perbaiki halaman yang lemah
- [ ] Sinkronkan ulang jadwal/biaya untuk Gelombang II

## Fase 2 — PPDB v2 (setelah Mei 2027)
- [ ] Diskusi dengan pengelola PSB berdasarkan `reference/audit_ppdb_dan_redesain.md` §3–§4
- [ ] Payment gateway (VA BSI/QRIS), WhatsApp Business API, ekspor Dapodik/EMIS
- [ ] Tombol "Daftar" website dialihkan ke PPDB v2; data biaya/jadwal dipakai bersama

## Fase 3 — Role Admin & Manajemen Konten (Tahap Akhir)
- [x] Rancang arsitektur Role Admin Opsi B (`docs/06-admin-architecture.md`): Next.js SSR/Cache + MySQL Hostinger (`drizzle-orm` + `mysql2`) + Auth Session + Cloudflare R2
- [x] Fondasi kode Admin: `src/db/schema.ts`, `src/db/index.ts`, `src/lib/r2.ts`, `src/lib/auth/*`, `scripts/seed-db.ts`, `.env.example`, & sentralisasi sisa data hardcoded (`HISTORY_STATS`, `SITE_MEDIA`, `TRADISI_ITEMS`, `mapsEmbedUrl`)
- [x] Lepas `output: "export"`, buat `src/lib/repositories/*` (cache + fallback `src/data/*`), `src/proxy.ts`, API `/api/admin/*`, & UI `/admin` (Login, Hero & CTA, PSB, Biaya, Kabar, Galeri R2, Kontak, Unit & Profil, Jadwal & FAQ, Manajemen User Admin, Audit Log)
- [x] Poles tampilan `/admin` & `/admin/login`: kartu statis tanpa animasi lift, ring fokus semua kontrol & tombol, target sentuh ≥44px, label/hint otomatis di `AdminField`, heading/tab berurutan, uploader R2 responsif — lolos `tsc`, `eslint`, & `next build`
- [x] Ubah `/admin` ke **layout dashboard konvensional**: sidebar sticky desktop (menu terkelompok + status R2), topbar sticky (hamburger mobile, breadcrumb, pencarian menu, "Lihat Situs", identitas user, tombol keluar), drawer mobile `role="dialog"` + focus trap/Escape/restore fokus, kartu KPI, grafik batang sebaran kabar per kategori + status terbit/draf, 5 kabar terbaru, akses cepat 4 modul, timeline audit — alur tab & 9 editor tetap utuh; lolos `tsc`, `eslint`, `next build`, & smoke test `GET /admin/login` 200 / `/admin` redirect 307
- [x] Manajemen foto R2 end-to-end: `r2Key` disimpan di `MediaAsset`/`KabarImage`/`kabarPosts.imageJson`, `POST /api/admin/media/delete` (izin `media:upload`, validasi `isR2UploadKey`), `PUT /api/admin/hero` + `gallery/[id]` + `kabar/[id]` menghapus objek lama setelah simpan sukses; `R2ImageUploader` menampilkan preview + badge status R2; `HeroEditor`/`GalleryEditor`/`KabarEditor` melacak key pending, menghapus objek yatim saat batal/edit/hapus, dan rollback ke foto tersimpan saat simpan gagal
- [x] Tab aktif `/admin` dipertahankan di URL (`?tab=<id>`, mis. `?tab=gallery`) lewat `history.replaceState` + sinkronisasi `popstate`, sehingga refresh tidak lagi melempar kembali ke Ringkasan; parameter divalidasi terhadap izin role (tab tak berizin/tidak valid → Ringkasan). Tab awal ditentukan di server (`src/app/admin/page.tsx` membaca `searchParams` → prop `initialTab`, logika bersama di `src/lib/admin-tabs.ts`) sehingga tidak ada kilatan Ringkasan sebelum tab tujuan tampil — lolos `tsc` & `eslint`

## Shot List Foto (1 hari sesi)
Mengaji/sorogan · bandongan · kelas formal SMPIT & SMAIT · laboratorium · perpustakaan · masjid saat berjamaah · asrama rapi · makan bersama · olahraga/ekskul · pengasuh & asatidz (potret) · gerbang & foto udara pondok · santri putri (jika ada, berjilbab) · 3 video testimoni wali santri (30–60 dtk) · wisuda Al-Qur'an (arsip).
Format: landscape & portrait, cahaya pagi/sore, izin tampil dari wali.

## Log Sesi
| Tanggal | Yang dikerjakan | Berikutnya |
|---|---|---|
| 2026-12-07 | Konsep, audit, brief PSB, dokumen panduan | Scaffold Next.js + Beranda + /psb |
| 2026-12-07 | Scaffold Next.js 16 + Tailwind v4 + static export + token warna & font | Lapisan data `src/data/` & `src/lib/` + komponen UI dasar |
| 2026-12-07 | Lapisan data `src/data/*` & helper `src/lib/*` selesai | Komponen UI dasar + Layout (Navbar, Footer, MobileActionBar) |
| 2026-12-07 | Komponen UI dasar, shared (`StatusPSBBadge`, `GeoPattern`, `BrandMark`), & Layout terpasang | Halaman Beranda (`/`) + komponen section & kartu |
| 2026-12-07 | Halaman Beranda (`/`) selesai (section 1–6, 9–12, JSON-LD `EducationalOrganization`) | Halaman `/psb` (jadwal, biaya, syarat, alur, offline, pindahan, FAQ) |
| 2026-12-07 | Halaman `/psb` selesai (jadwal, tabel/tab biaya, checklist, rekening, offline, pindahan, FAQPage JSON-LD) | Halaman `/jenjang/[unit]`, `/profil`, `/kontak` |
| 2026-12-07 | Halaman `/jenjang/[unit]`, `/profil`, `/kontak`, `sitemap.ts`, `robots.ts`, `not-found.tsx` selesai | OG image + GA4 tracking + uji mobile/aksesibilitas + deploy preview Cloudflare Pages |
| 2026-12-07 | OG image (`1200×630`) + GA4 tracking (`click_daftar_psb`, `click_whatsapp`, `view_biaya`) selesai | Uji mobile (360px), aksesibilitas, & deploy preview via Vercel |
| 2026-12-08 | Uji browser 360px & 1280px selesai; perbaikan perataan ikon WA, header mobile `BrandMark`, & `opengraph-image.png` | Commit & push ke GitHub untuk preview Vercel + Lighthouse check |
| 2026-12-08 | Optimasi & pasang logo resmi pondok, SMPIT, SMAIT, Yayasan Al-Ishlah (`public/brand/*.webp`, `icon.png`, `favicon.ico`) | Commit & push ke GitHub + lengkapi foto dokumentasi & data ⚠️ |
| 2026-12-08 | Optimasi & pasang 3 foto pondok ke WebP (`hero-santri.webp`, `santri-putri.webp`, `gedung-kelas.webp`) + verifikasi browser | Commit & push ke GitHub untuk update preview Vercel |
| 2026-12-08 | Pasang Visi, Misi (5 poin), & Tujuan resmi Tebuireng 4 dari `tebuireng.online` ke `src/data/site.ts` & `/profil` | Commit & push logo, foto WebP, dan Visi-Misi ke GitHub/Vercel |
| 2026-12-08 | Tambah linimasa Sejarah Berdirinya Tebuireng 4 (2014) ke `src/data/site.ts` & `/profil` | Commit & push seluruh update terbaru ke GitHub/Vercel |
| 2026-12-15 | Audit live preview `https://tebuireng4.vercel.app/` (desktop/mobile, rute, GA4 `G-M0W2N0M106`), bersihkan aset mentah `public/foto/`, `public/logo/`, & 5 SVG bawaan Next.js | Commit & push pembersihan `public/`, uji Lighthouse, & tunggu konfirmasi data ⚠️ klien |
| 2026-12-16 | Tetapkan jadwal daftar ulang sesuai brosur & konfirmasi klien (Gel. I: 31 Jan–15 Feb 2027, Gel. II: 23–31 Mei 2027) di `src/data/ppdb.ts`, `faq.ts`, & `ScheduleWaves.tsx` | Uji Lighthouse & tunggu konfirmasi sisa data ⚠️ klien |
| 2026-12-17 | Tetapkan WA utama ke Ustadz Alif Muharom (`0852-6439-3799`), aktifkan kontak Ikhsan (`0895-3088-9106`), & rapikan tombol WhatsApp di mobile 360px (`Button.tsx`, `shrink-0`, hapus ikon `↗` ganda) | Commit/push perubahan & lanjut uji Lighthouse |
| 2026-12-17 | Catat keputusan orientasi website **Opsi A (Seimbang)**, mempertahankan eyebrow Hero saat ini dengan rencana toggle via **Role Admin**, serta roadmap Fase 1b (`AGENTS.md`, `02`, `03`, `04`, `05`) | Eksekusi rebalancing Beranda (Opsi A), halaman `/kepesantrenan` & `/kabar`, atau perancangan skema Role Admin |
| 2026-12-17 | Selesaikan **Tahap 1 (Opsi A Seimbang)**: tambah `HERO_PRESETS` (`psb`/`profil`), `ProfileSummarySection`, `PpdbSummarySection`, seimbangkan `FAQ`, `CLOSING_CTA_COPY`, & `MobileActionBar`; lolos `eslint` + `next build` (14 halaman statis) | Lanjut Tahap 2 (`/kepesantrenan`, `/profil/legalitas`, `/kabar`) atau Tahap 3 (arsitektur Role Admin), serta commit/push + uji Lighthouse |
| 2026-12-17 | Selesaikan **Tahap 2 (Profil & Kepesantrenan)**: bangun `/kepesantrenan` & `/profil/legalitas`, perbaiki multi-dropdown `Navbar` (`Profil ▾`, `Jenjang ▾`), tambah menu ke `Footer`, `ScheduleSection`, `/profil`, & `sitemap.ts` | Lanjut Tahap 3 (arsitektur Role Admin), lengkapi `/kabar` & pengasuh saat data klien siap, serta uji Lighthouse |
| 2026-12-17 | Pindahkan **Role Admin** ke Fase 3 (akhir); bangun `/kabar`, `/kabar/[slug]`, `KabarFilterList`, `KabarPreviewSection` di Beranda, & data awal terverifikasi (`src/data/kabar.ts`); sesuaikan breakpoint menu `Navbar`/`MobileMenu` ke `lg:` | Commit/push perubahan, uji browser + Lighthouse, & tunggu konfirmasi data ⚠️ klien (pengasuh, prestasi, kabar terbaru) |
| 2026-12-17 | Review browser 11 rute (`360x800` & `1280x800`) + audit Lighthouse lokal; perbaiki `<dl>` di `/psb`, ubah GA4 ke `lazyOnload`, & tambah `scripts/sync-export-rsc.mjs` (`postbuild`) → Accessibility **100**, Best Practices **100**, SEO **100** (LCP mobile `2.5s` / `/psb` `1.2s`, CLS `0`) | Commit/push ke preview Vercel & uji ulang PageSpeed Insights production URL |
| 2026-12-20 | Audit `axe-core` (8 rute 360px) & Lighthouse (10 run mobile/desktop + Vercel preview); perbaiki `scrollable-region-focusable` (`ProgramSection`, `FeeTable`), target sentuh ≥ 44px (`Footer`, `PpdbSummarySection`, `Kabar*`, `profil`, `kepesantrenan`), `fetchPriority="high"` hero/LCP, & `preload: false` font Arab → `axe` **0 violation**, Lighthouse A11y/BP/SEO **100**, LCP mobile `/` `2.4s`; hapus baris **Estimasi Total Tahun Ke-1 (12 bulan syahriyah)**; rapikan `ProfileSummarySection` (mobile 2 kartu + strip NSPP, bingkai foto asimetris, label `Luas lahan awal pondok`) & tambah `GallerySection` + `GalleryLightboxGrid` (8 foto susunan masonry ala Pinterest + popup fullscreen di `src/data/gallery.ts`) di Beranda | Commit/push pembaruan ke Vercel, uji di HP Android/iPhone fisik, & tunggu konfirmasi data ⚠️ klien |
| 2026-12-21 | Tetapkan arsitektur Role Admin **Opsi B (Next.js SSR/Cache + MySQL Hostinger + Auth + Cloudflare R2)** di `docs/06-admin-architecture.md`; pasang `drizzle-orm`, `mysql2`, `@aws-sdk/client-s3`, `@aws-sdk/s3-request-presigner`, `zod`, `drizzle-kit`, `tsx`, `dotenv`; bangun `src/db/schema.ts`, `src/db/index.ts`, `src/lib/r2.ts`, `src/lib/auth/*`, `scripts/seed-db.ts`, `drizzle.config.ts`, `.env.example`; & sentralisasi sisa data hardcoded (`HISTORY_STATS`, `SITE_MEDIA`, `TRADISI_ITEMS`, `mapsEmbedUrl`) | Isi `.env.local` (MySQL Hostinger & R2) untuk `db:push` + `db:seed`, lalu bangun `src/lib/repositories/*`, `src/proxy.ts`, & UI `/admin` (Poin 2) |
| 2026-12-21 | Selesaikan Poin 2: uji `db:push` + `db:seed` ke MySQL lokal (`tebuireng4_web`); lepas `output: "export"`; bangun `src/lib/repositories/content.ts` (cache `unstable_cache` + `revalidateTag` + fallback `src/data/*`), hubungkan seluruh halaman publik; bangun `src/proxy.ts`, `/api/auth/*`, `/api/admin/*`, & UI `/admin/login` + `/admin` (Hero, PSB, Biaya, Kabar, Galeri R2, Kontak, Unit & Profil, Jadwal & FAQ, User Admin, Audit Log) | Uji login & alur edit `/admin` di runtime lokal, lalu lengkapi kredensial R2 & MySQL Hostinger saat deploy produksi |
| 2026-12-21 | Pasang arsitektur animasi terpadu (`gsap`, `@gsap/react`, `motion`, `lenis`): `MotionProvider` (Lenis + `ScrollTrigger` ticker sync + `LazyMotion` `domAnimation` + `MotionConfig reducedMotion="user"`), `GsapSplitHeading`/`GsapSectionHeader` (judul muncul per kata saat di-scroll + garis aksen emas + `GsapCountUp`), `Card` (`whileInView` stagger + spring hover), `MotionTabPill` (`layoutId`), serta `AnimatePresence` (`Navbar`, `MobileMenu`, `MobileActionBar`, `GalleryLightboxGrid`); lolos `eslint` + `next build` (21 halaman statis) | Uji ulang browser & Lighthouse pada bundle terbaru, uji di HP Android/iPhone fisik, & commit/push ke Vercel |
| 2026-12-21 | Tambah data & section **Perlengkapan Masuk Pondok & Barang Dilarang** (Putra 22 item + 9 larangan, Putri 24 item + 13 larangan) di `src/data/packing.ts` & `PackingGuideTabs.tsx`, pasang di `/psb#perlengkapan`, tautkan di `/kepesantrenan`, dan tambah FAQ larangan HP & perlengkapan di `src/data/faq.ts` | Uji ulang browser & Lighthouse, uji di HP Android/iPhone fisik, & commit/push ke Vercel |
| 2026-12-21 | Poles tampilan `/admin` & `/admin/login`: opt-out `hoverLift` di `Card`, dashboard `AdminDashboardClient` ditata ulang (heading per tab, `aria-current`, kartu statis), `AdminField` auto-id + `aria-describedby` hint, `R2ImageUploader` fokus/status/error, preset Hero & pemilih unit `aria-pressed`, label checkbox/radio & tombol hapus ber-ring fokus target ≥44px, halaman login dirapikan — lolos `tsc`, `eslint`, & `next build` | Uji visual/login runtime dengan MySQL lokal, lalu isi kredensial R2 & MySQL Hostinger saat deploy produksi |
| 2026-12-21 | Ubah `/admin` ke **layout dashboard konvensional** (`AdminDashboardClient.tsx`): sidebar sticky + menu terkelompok/status R2, topbar sticky (breadcrumb, pencarian menu `role="search"`, "Lihat Situs", identitas, keluar), drawer mobile dengan focus trap + Escape + restore fokus, kartu KPI, grafik batang sebaran kabar per kategori & status terbit/draf, 5 kabar terbaru, akses cepat 4 modul, timeline audit (`audit:view`); alur tab & 9 editor tetap — lolos `tsc`, `eslint`, `next build`, smoke test `/admin/login` 200 & `/admin` 307 | Uji login/edit runtime dengan MySQL lokal, lalu isi kredensial R2 & MySQL Hostinger saat deploy produksi |
| 2026-12-21 | Pastikan waktu **Aktivitas Terbaru** tampil eksplisit dalam **WIB** (`Asia/Jakarta`): `src/app/admin/page.tsx` memformat tanggal/jam dengan `timeZoneName: "short"` (`… WIB`) & subjudul kartu mencantumkan "(waktu WIB)" — lolos `tsc`, `eslint`, `next build` | Uji login/edit runtime dengan MySQL lokal, lalu isi kredensial R2 & MySQL Hostinger saat deploy produksi |
| 2026-12-21 | Perbaiki pergeseran +7 jam **Aktivitas Terbaru** (Drizzle membaca kolom `TIMESTAMP` sebagai UTC, sedangkan sesi MySQL lokal memakai `SYSTEM`/WIB): `src/db/index.ts` menyetel `timezone: "Z"` + `SET time_zone = '+00:00'` di tiap koneksi pool (destroy bila gagal); formatter `Asia/Jakarta` kini menampilkan `21 Des 2026, 21.01 WIB` (bukan `22 Des 2026, 04.01 WIB`) — lolos `tsc`, `eslint`, `next build`, uji transaksi insert default/eksplisit, & smoke login `/admin` 200 dengan jam WIB aktual | Uji login/edit runtime dengan MySQL lokal, lalu isi kredensial R2 & MySQL Hostinger saat deploy produksi |
| 2026-12-22 | Tab aktif `/admin` dipertahankan saat refresh via query string `?tab=<id>` (`AdminDashboardClient.tsx`: `handleSelectTab` memperbarui URL dengan `history.replaceState`, mount + `popstate` membaca `?tab` dan memvalidasi terhadap izin role; tab tak valid/tak berizin → Ringkasan). Hilangkan kilatan Ringkasan: tab awal dihitung di server (`src/app/admin/page.tsx` `searchParams` → `initialTab`, validasi bersama di `src/lib/admin-tabs.ts`) dan dipakai langsung sebagai state awal — lolos `tsc`, `eslint`, & `next build` | Uji manual refresh di beberapa menu `/admin` pada browser, lalu uji manual alur upload → batal → simpan-gagal di UI `/admin` |
| 2026-12-22 | Manajemen foto R2 end-to-end: `r2Key` di `MediaAsset`/`KabarImage`/`kabarPosts.imageJson`, `POST /api/admin/media/delete` (izin `media:upload`, validasi `isR2UploadKey`, audit log), `PUT /api/admin/hero` + `gallery/[id]` + `kabar/[id]` menghapus objek lama setelah simpan sukses, `R2ImageUploader` preview + badge status R2, `HeroEditor`/`GalleryEditor`/`KabarEditor` melacak key pending & menghapus objek yatim saat batal/simpan gagal/unmount — lolos `tsc`, `eslint`, `next build`; CORS bucket `tebuireng4` diverifikasi `204` untuk `localhost:3000` & `tebuireng4.com`; uji isolasi API (item galeri sementara via `/api/admin/gallery`) lolos 8/8: presign → upload → GET publik 200, ganti foto menghapus objek lama (404) & objek baru tetap 200, key tidak valid ditolak 400, objek yatim terhapus via `/api/admin/media/delete` (404), hapus item menghapus objek R2 (404) | Uji manual alur upload → batal → simpan-gagal di UI `/admin` (browser), lalu isi kredensial R2 & MySQL Hostinger saat deploy produksi |
