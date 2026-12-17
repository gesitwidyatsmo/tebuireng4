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
- [ ] Uji mobile (Android/iPhone nyata), aksesibilitas (axe/WAVE), & Lighthouse
- [x] Deploy preview Vercel (`https://tebuireng4.vercel.app/`) & audit browser 360px/1280px
- [ ] Review klien → launch domain `tebuireng4.com` (Cloudflare Pages / Vercel saat DNS siap)

**Rencana cadangan:** jika aset/data belum siap, rilis minimal **halaman `/psb`** + Beranda ringkas.

## Fase 1b — Penyempurnaan (Jan–Mar 2027)
- [ ] Sesi foto & video (shot list di bawah) → ganti semua placeholder
- [ ] `/kepesantrenan`, `/profil/legalitas`, `/kabar` (+ pilih CMS)
- [ ] Section Prestasi, Alumni, Testimoni
- [ ] Evaluasi data GA4 Gelombang I → perbaiki halaman yang lemah
- [ ] Sinkronkan ulang jadwal/biaya untuk Gelombang II

## Fase 2 — PPDB v2 (setelah Mei 2027)
- [ ] Diskusi dengan pengelola PSB berdasarkan `reference/audit_ppdb_dan_redesain.md` §3–§4
- [ ] Payment gateway (VA BSI/QRIS), WhatsApp Business API, ekspor Dapodik/EMIS
- [ ] Tombol "Daftar" website dialihkan ke PPDB v2; data biaya/jadwal dipakai bersama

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
