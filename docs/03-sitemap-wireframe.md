# 03 — Sitemap, Navigasi & Wireframe

## 1. Sitemap & Prioritas
| Route | Halaman | Fase |
|---|---|---|
| `/` | Beranda | 1 (sebelum 4 Jan) |
| `/psb` | Biaya & PSB (jadwal, biaya, syarat, alur, FAQ) | 1 |
| `/jenjang/smpit` · `/jenjang/smait` · `/jenjang/salaf` | Landing per unit | 1 |
| `/profil` | Tentang, sejarah & sanad Tebuireng, pengasuh | 1 (ringkas) |
| `/kontak` | Alamat, peta, WA, jam layanan | 1 |
| `/kepesantrenan` | Jadwal harian/mingguan/tahunan, Madrasah Diniyah, asrama, kesehatan | 2 |
| `/profil/legalitas` | Izin, NPSN, akreditasi | 2 |
| `/kabar` · `/kabar/[slug]` | Berita, prestasi, galeri (filter) | 2 |
| `/kebijakan-privasi` | Privasi | 2 |

## 2. Navbar
Desktop: `[Logo]  Profil▾  Jenjang▾  Kepesantrenan  Kabar  Kontak   [Daftar PSB 2027]`
- Profil ▾: Tentang & Sanad · Pengasuh & Asatidz · Legalitas · Fasilitas
- Jenjang ▾: SMPIT · SMAIT · Salaf
- Tombol "Daftar PSB" → `/psb` (bukan langsung ke formulir; halaman PSB yang punya tombol keluar ke formulir).
- Fase 1: menu yang halamannya belum ada **disembunyikan**, jangan link mati.

Mobile: header sticky 56px (`Logo` · tombol `Daftar` kecil · hamburger) → menu full-screen sheet dengan accordion + nomor WA di bawah. `MobileActionBar` sticky di bawah setelah scroll 1 layar.

## 3. Footer
| Identitas | Jenjang | Informasi | Hubungi |
|---|---|---|---|
| Logo, 1 kalimat positioning, "Bagian dari jaringan Pesantren Tebuireng", ikon sosmed | SMPIT · SMAIT · Salaf · PSB 2027 | Profil · Kepesantrenan · Kabar · FAQ · Kebijakan Privasi | Alamat (link Maps) · WA resmi · jam layanan |
Baris bawah: © 2027 Yayasan Al-Ishlah Kuala Gading · NSPP 510314020009.

## 4. Beranda (`/`)
Urutan mengikuti pertanyaan orang tua: *Apa ini? → Bisa dipercaya? → Cocok? → Anak aman? → Biaya? → Cara daftar?*

| # | Section | Isi | CTA |
|---|---|---|---|
| 1 | **Hero** | `StatusPSBBadge`, H1, sub, 1 foto (ArchFrame) — tanpa slider | `Daftar Gelombang I` → `/psb` · `Lihat Biaya Lengkap` → `/psb#biaya` |
| 2 | **Trust bar** | Diresmikan 2014 oleh Gus Sholah · Izin Kemenag sejak 2015 · SMPIT & SMAIT terakreditasi · Silaturahmi tahunan ke Tebuireng Jombang · Makan 3× sehari | — |
| 3 | **Pilih Jenjang** | 3 `UnitCard` (usia, fokus, "biaya daftar ulang mulai Rp …") | `Lihat program →` |
| 4 | **Kenapa Kami** | 4 poin + bukti: Sanad Tebuireng · Formal + Diniyah terpadu · Pembiasaan ibadah 24 jam · Fasilitas asrama & makan 3× | — |
| 5 | **Sehari di Pesantren** | `DailyTimeline` 8 titik + tab Mingguan/Tahunan | `Lihat jadwal lengkap` |
| 6 | **Program & Kegiatan** | Kartu scroll horizontal (mobile): Madrasah Diniyah, Sorogan Al-Qur'an, Bandongan & Syawir, Ekstrakurikuler, Wisuda Al-Qur'an | — |
| 7 | **Prestasi & Alumni** | `TODO(data)` — sembunyikan section bila data belum ada | — |
| 8 | **Testimoni Wali** | `TODO(data)` — sembunyikan bila belum ada | — |
| 9 | **Biaya Transparan** | 3 `FeeCard` ringkas + syahriyah | `Lihat rincian biaya` → `/psb#biaya` |
| 10 | **Alur PSB** | `StepFlow`: Isi formulir online → Bayar Rp 180.000 → Tes masuk → Pengumuman & daftar ulang | `Mulai Pendaftaran` |
| 11 | **FAQ** | 6–8 pertanyaan (`FAQAccordion`) | — |
| 12 | **CTA Penutup** | Latar `primary-dark` + `GeoPattern`, "Ayo Mondok!" | `Daftar Sekarang` · `Tanya via WA` |

## 5. Biaya & PSB (`/psb`) — halaman konversi utama
| # | Section | Isi |
|---|---|---|
| 1 | Header ringkas | H1 "Penerimaan Santri Baru 2027/2028", `StatusPSBBadge`, CTA `Isi Formulir Pendaftaran ↗` + `Tanya via WA` |
| 2 | **Jadwal** (`#jadwal`) | Tabel/kartu Gelombang I & II, gelombang aktif disorot |
| 3 | **Biaya** (`#biaya`) | Tab unit (mobile) / `FeeTable` (desktop); `FeeCard` dengan estimasi tahun pertama; kotak ketentuan (`accent-soft`) |
| 4 | **Syarat & Checklist** (`#syarat`) | Daftar dokumen dengan ikon centang, tombol "Salin checklist ke WA" |
| 5 | **Alur Pendaftaran** | 4–5 langkah detail, termasuk info rekening BSI & cara konfirmasi |
| 6 | **Pendaftaran Offline** | Hari, jam, lokasi + link Maps |
| 7 | **Santri Pindahan / Naik Tingkat** | Instruksi khusus + WA |
| 8 | **FAQ PSB** | Pembayaran, tes, pengumuman, pengembalian dana, cicilan |
| 9 | CTA akhir | `Isi Formulir Pendaftaran ↗` — dengan teks kecil "Anda akan diarahkan ke Portal Pendaftaran resmi psbtebuireng4.com" |

## 6. Landing Jenjang (`/jenjang/[unit]`)
Hero unit (nama, usia, 1 kalimat) → Untuk siapa unit ini → Kurikulum (formal + diniyah) → Sehari-hari (link ke timeline) → Biaya unit ini (`FeeCard`) → Syarat khusus → Legalitas singkat (NPSN, akreditasi) → FAQ unit → CTA `Daftar {Unit}`.
Salaf: tekankan "mondok tanpa sekolah formal, fokus kitab kuning & tafaqquh fiddin".

## 7. Profil (`/profil`) — Fase 1 ringkas
Sejarah & peresmian (foto Gus Sholah bila ada) → Sanad Tebuireng → Visi-misi (⚠️ minta ke klien) → Pengasuh → Fasilitas → CTA.

## 8. Kontak (`/kontak`)
Kartu WA resmi (tombol besar) → daftar panitia → alamat + embed Google Maps (lazy-load, dengan fallback link) → jam layanan offline.
