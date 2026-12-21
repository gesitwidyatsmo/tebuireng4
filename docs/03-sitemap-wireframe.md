# 03 — Sitemap, Navigasi & Wireframe

## 1. Sitemap & Prioritas
| Route | Halaman | Fase |
|---|---|---|
| `/` | Beranda (Opsi A — Seimbang: Profil Pondok & Sekolah + 1 section ringkas PSB) | 1 (rebalance) |
| `/psb` | Biaya & PSB (jadwal, biaya, syarat, alur, FAQ lengkap) | 1 |
| `/jenjang/smpit` · `/jenjang/smait` · `/jenjang/salaf` | Landing per unit | 1 |
| `/profil` | Tentang, sejarah & sanad Tebuireng, visi-misi, pengasuh & pimpinan unit, fasilitas | 1 (diperkuat) |
| `/kontak` | Alamat, peta, WA, jam layanan | 1 |
| `/kepesantrenan` | Jadwal harian/mingguan/tahunan, Madrasah Diniyah, tradisi sorogan/bandongan/syawir/ro'an, asrama, aturan kunjungan & kesehatan | 1b (prioritas profil) |
| `/profil/legalitas` | Izin Kemenag/NSPP, SK, NPSN, akreditasi tiap unit | 1b |
| `/galeri` | Galeri foto lingkungan & kegiatan santri (masonry Pinterest + filter kategori + popup fullscreen) | 1b |
| `/kabar` · `/kabar/[slug]` | Berita, pengumuman, prestasi santri, agenda pondok | 1b (dikelola Admin) |
| `/kebijakan-privasi` | Privasi | 1b |
| `/admin` *(rencana)* | Panel Role Admin: atur konten website, mode tampilan Hero/Eyebrow (PSB vs Profil), toggle badge PSB, kelola Kabar/Prestasi/Pengasuh/Jadwal | Tahap Admin/CMS |

## 2. Navbar
Desktop: `[Logo]  Profil▾  Jenjang▾  Kepesantrenan  Kabar  Biaya & PSB  Kontak   [Daftar PSB 2027]`
- Profil ▾: Tentang & Sanad · Sejarah & Visi-Misi · Pengasuh & Pimpinan · Legalitas · Fasilitas
- Jenjang ▾: SMPIT · SMAIT · Salaf
- Tombol "Daftar PSB" → `/psb` (bukan langsung ke formulir; halaman PSB yang punya tombol keluar ke formulir).
- Menu yang halamannya belum dirilis **disembunyikan** agar tidak ada tautan mati.

Mobile: header sticky 56px (`Logo` · tombol `Daftar` kecil · hamburger) → menu full-screen sheet dengan accordion + nomor WA di bawah. `MobileActionBar` sticky di bawah setelah scroll 1 layar (di halaman non-PSB tampil netral: `Tanya via WA` + `Info PSB` / `Hubungi Pondok`; di `/psb` tampil `Tanya via WA` + `Daftar`).

## 3. Footer
| Identitas | Jenjang | Informasi | Hubungi |
|---|---|---|---|
| Logo, 1 kalimat positioning, "Bagian dari jaringan Pesantren Tebuireng", ikon sosmed | SMPIT · SMAIT · Salaf · PSB 2027 | Profil · Kepesantrenan · Kabar · FAQ · Kebijakan Privasi | Alamat (link Maps) · WA resmi · jam layanan |
Baris bawah: © 2027 Yayasan Al-Ishlah Kuala Gading · NSPP 510314020009.

## 4. Beranda (`/`) — Opsi A (Seimbang: Profil Pondok & Sekolah)
Urutan mengikuti pertanyaan orang tua saat mengenal lembaga: *Pesantren apa ini? → Bagaimana sejarah & sanadnya? → Apa saja jenjangnya? → Bagaimana keseharian & pembinaannya? → Bagaimana fasilitas & kabarnya? → Kalau mau mendaftar bagaimana?*

| # | Section | Isi | CTA |
|---|---|---|---|
| 1 | **Hero** | **Eyebrow saat ini tetap** (`PSB Tahun Ajaran 2027/2028`), `StatusPSBBadge`, H1, sub, 1 foto (ArchFrame). *Ke depan Admin dapat toggle antara mode PSB vs mode Profil Pondok.* | CTA seimbang: `Kenali Profil Pondok` (`/profil`) & `Info PSB & Biaya` (`/psb`) — atau sesuai preset mode Admin |
| 2 | **Trust bar** | Diresmikan 2014 oleh Gus Sholah · Izin Kemenag sejak 2015 · SMPIT & SMAIT terakreditasi · Silaturahmi tahunan ke Tebuireng Jombang · Makan 3× sehari | — |
| 3 | **Profil & Sejarah Singkat** *(baru)* | Ringkasan berdirinya pondok (2014, hibah lahan 2 ha, gotong royong warga Kuala Gading & Gus Sholah) + Visi pondok & pengasuhan | `Baca Sejarah & Profil Lengkap →` (`/profil`) |
| 4 | **Pilih Jenjang** | 3 `UnitCard` (SMPIT, SMAIT, Salaf — fokus pendidikan, usia, & Madrasah Diniyah wajib) | `Lihat program →` (`/jenjang/[unit]`) |
| 5 | **Kenapa Kami** | 4 poin + bukti: Sanad Tebuireng · Formal + Diniyah terpadu · Pembiasaan ibadah 24 jam · Fasilitas asrama & makan 3× | — |
| 6 | **Sehari di Pesantren** | `DailyTimeline` 8 titik + tab Mingguan/Tahunan | `Lihat kehidupan kepesantrenan` (`/kepesantrenan`) |
| 7 | **Program, Ekskul & Fasilitas** | Kartu Madrasah Diniyah, Sorogan Al-Qur'an, Bandongan & Syawir, Ekstrakurikuler (⚠️ data klien), Wisuda Al-Qur'an + highlight fasilitas | — |
| 8 | **Kabar & Prestasi Santri** | Ringkasan berita/kegiatan & prestasi (`TODO(data)` — sembunyikan bila data belum ada; dikelola Admin) | `Lihat semua kabar →` (`/kabar`) |
| 9 | **Testimoni Wali** | `TODO(data)` — sembunyikan bila belum ada | — |
| 10 | **Ringkasan Info PSB** *(menggantikan FeeSection penuh + StepFlowSection teknis di Beranda)* | 1 section ringkas: status Gelombang I/II, kisaran biaya daftar ulang & syahriyah, serta ringkasan 4 langkah pendaftaran | `Lihat Biaya, Syarat & Alur PSB →` (`/psb`) |
| 11 | **FAQ Umum Pondok & Sekolah** | 5–6 pertanyaan tentang kehidupan santri, perbedaan SMPIT/SMAIT/Salaf, Madrasah Diniyah, asrama (`FAQAccordion`) | `Lihat semua FAQ PSB →` (`/psb#faq`) |
| 12 | **CTA Penutup** | Latar `primary-dark` + `GeoPattern`, ajakan mengenal pondok / konsultasi pendidikan & info PSB | `Info PSB 2027` (`/psb`) · `Tanya via WA` |

> **Catatan transisi:** Detail tabel/kartu biaya lengkap (`FeeCard`/`FeeTable`), checklist syarat, rekening BSI, dan alur 4 langkah detail tetap lengkap di `/psb`.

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
