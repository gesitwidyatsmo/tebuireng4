# 05 — Roadmap & Checklist Tugas

**Tanggal kunci:** Gelombang I dibuka **4 Jan 2027** · Gelombang II dibuka **3 Apr 2027**.

## Fase 0 — Persiapan (Des 2026)
- [x] Konsep UI/UX & design system
- [x] Audit brosur + sistem PSB lama
- [x] Brief perbaikan untuk pengelola PSB (`reference/brief_perbaikan_psb.md`)
- [x] Dokumen panduan proyek
- [ ] **Klien:** kirim brief ke pengelola PSB (tenggat perbaikan 31 Des)
- [ ] **Klien:** pulihkan akses akun Niagahoster (tebuireng4.com)
- [ ] **Klien:** konfirmasi data ⚠️ di `02-content-data.md` + tetapkan 1 nomor WA resmi
- [ ] **Klien:** minta logo vektor ke desainer brosur

## Fase 1 — Website MVP (target sebelum 4 Jan 2027)
- [x] Scaffold Next.js + Tailwind v4 + font + token warna
- [x] Komponen UI dasar: Button, Card, Badge, Container, Section, Accordion
- [x] Layout: Navbar (desktop + mobile sheet), Footer, MobileActionBar
- [x] File data: `site`, `contacts`, `units`, `ppdb`, `fees`, `schedule`, `faq` + helper `lib/`
- [x] Beranda (section 1–6, 9–12; sembunyikan 7–8 jika data belum ada)
- [x] Halaman `/psb` (jadwal, biaya, syarat, alur, offline, pindahan, FAQ)
- [ ] Landing `/jenjang/smpit|smait|salaf`
- [ ] `/profil` ringkas, `/kontak`
- [ ] SEO dasar (metadata, OG image, sitemap, robots, JSON-LD)
- [ ] GA4 + event klik Daftar/WA
- [ ] Uji mobile, aksesibilitas, Lighthouse
- [ ] Deploy preview Cloudflare Pages → review klien → launch (jika DNS siap)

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
