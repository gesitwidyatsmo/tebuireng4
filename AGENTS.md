# AGENTS.md — Panduan Utama Proyek Website Tebuireng 4 Al-Ishlah

> **Baca file ini PERTAMA sebelum mengerjakan apa pun.** File ini adalah pintu masuk untuk manusia maupun AI agent. Detail ada di folder `docs/`.

## 1. Ringkasan Proyek
| Item | Isi |
|---|---|
| Klien | Pondok Pesantren Tebuireng 4 Al-Ishlah — Kuala Gading, Batang Cenaku, Indragiri Hulu, Riau |
| Unit | **SMPIT**, **SMAIT**, **Salaf** (+ Madrasah Diniyah untuk semua santri — bukan pilihan daftar) |
| Tujuan | (1) Website resmi profil pondok & sekolah yang modern dan terpercaya sepanjang tahun, (2) menaikkan pendaftar PSB/PPDB online secara proporsional |
| Audiens | Orang tua kelas menengah (mayoritas via HP, sering dari link WhatsApp), wali santri, & calon santri |
| Domain | `tebuireng4.com` (website utama, akan diganti) · `psbtebuireng4.com` (sistem PSB lama, dipegang pihak lain) |
| Bahasa situs | Bahasa Indonesia (istilah pesantren boleh: syahriyah, sorogan, ro'an, musyrif, dll.) |

## 2. Keputusan yang Sudah Final
1. **Bangun website baru dulu**, sistem PSB **tetap pakai yang lama** (`psbtebuireng4.com`). Tombol "Daftar" → link keluar ke `https://psbtebuireng4.com/formulir?utm_source=website&utm_medium=cta`.
2. Rancangan **PPDB v2 disimpan** untuk dibangun setelah PSB 2027 selesai → `docs/reference/audit_ppdb_dan_redesain.md` §3–§4.
3. **Orientasi Website Utama — Opsi A (Seimbang)**: Beranda diposisikan sebagai **profil resmi pondok & sekolah** (profil singkat, sejarah & sanad, jenjang pendidikan, keseharian santri, program/ekskul, fasilitas), sedangkan PSB muncul secara proporsional sebagai **1 section ringkas** (jadwal gelombang + CTA ke `/psb`) dan di navigasi. Detail lengkap PSB terpusat di `/psb`.
4. **Pengaturan Hero & Role Admin**: Saat ini **eyebrow Hero dipertahankan seperti sekarang** (`"PSB Tahun Ajaran 2027/2028"`). Ke depan akan dibangun **Role Admin** untuk mengatur isi website, termasuk opsi/toggle tampilan Hero (mode **PSB Aktif** vs mode **Profil Pondok**), konten `/kabar`, profil pengasuh, dan data pondok lainnya.
5. **Biaya ditampilkan terbuka** di website (terutama di `/psb` dan unit terkait).
6. Stack: **Next.js (App Router) + TypeScript + Tailwind CSS v4**, **static export** di awal, deploy **Cloudflare Pages** (bukan hosting Niagahoster lama — PHP 5.6/shared hosting). Catatan: saat Role Admin/CMS diaktifkan, perlu penyesuaian arsitektur (headless/Git CMS atau mode server/SSR + auth).
7. **Satu sumber data**: jadwal, biaya, syarat, kontak hanya di `src/data/*.ts`. Dilarang menulis angka biaya/tanggal langsung di komponen.
8. Aset foto **belum ada** → pakai placeholder dengan rasio terkunci; mudah diganti nanti.

## 3. Status Saat Ini (update tiap sesi!)
- [x] Konsep UI/UX, audit brosur & sistem PSB, brief perbaikan PSB
- [x] Dokumen panduan (`AGENTS.md` + `docs/`)
- [x] Scaffold Next.js + design tokens
- [x] Halaman Beranda (rebalanced ke Opsi A Seimbang sesuai kesepakatan 17 Des 2026)
- [x] Halaman Biaya & PPDB (termasuk daftar perlengkapan masuk pondok & barang dilarang Putra/Putri di `/psb#perlengkapan`)
- [x] Halaman Jenjang (SMPIT/SMAIT/Salaf), Profil, Legalitas (`/profil/legalitas`), Kepesantrenan (`/kepesantrenan`), Kabar (`/kabar`), Kontak
- [x] Deploy preview Vercel (`https://tebuireng4.vercel.app/`) & pembersihan aset mentah `public/`
- [ ] Profil pengasuh/kepala unit & berita/prestasi terbaru (tunggu data klien)
- [x] Audit aksesibilitas (`axe-core` 0 violation) & Lighthouse (A11y/BP/SEO 100, CLS 0, LCP mobile `/` 2.4s)
- [x] Peningkatan animasi & micro-interaction (`GSAP` word-by-word heading reveal & count-up, `Motion` card reveal/hover & `layoutId` tab, `Lenis` smooth scroll tersinkron `ScrollTrigger`)
- [ ] Uji di perangkat mobile fisik (Android/iPhone) + konfirmasi data ⚠️ klien + launch domain (`tebuireng4.com`)
- [x] Tahap akhir: Role Admin & manajemen konten dinamis — **Arsitektur Opsi B (Next.js SSR/Cache + MySQL + Auth + Cloudflare R2), skema/seed, proteksi Proxy, API CRUD, dashboard `/admin` (layout dashboard konvensional: sidebar + topbar sticky + drawer mobile + kartu KPI/grafik/timeline audit berlabel WIB/`Asia/Jakarta` dengan sesi DB UTC), dan tampilan `/admin/login` yang dipoles (kartu statis, label/hint otomatis, ring fokus & target sentuh WCAG 2.2 AA) telah dibangun & terverifikasi `tsc`/`eslint`/`build`; tinggal mengisi kredensial R2 & MySQL Hostinger saat deploy produksi**
- [x] Manajemen foto R2 di `/admin`: penggantian foto hero/galeri/kabar menyimpan `r2Key` baru & otomatis menghapus objek lama setelah simpan sukses; batal edit memulihkan foto tersimpan & menghapus objek yatim lewat `POST /api/admin/media/delete` (validasi `isR2UploadKey`); uploader menampilkan preview + status "Tersimpan di R2"/"Gambar lokal"; uji isolasi API 8/8 PASS (presign → upload → GET publik 200, ganti foto hapus objek lama 404, key invalid 400, objek yatim terhapus via `/api/admin/media/delete`, hapus item hapus objek R2) — tersisa uji manual alur upload/batal/simpan-gagal di UI browser
- [x] Tab aktif `/admin` tersimpan di URL (`?tab=<id>`): refresh tetap di menu yang sama (mis. `?tab=gallery`), parameter divalidasi terhadap izin role, tab tidak valid kembali ke Ringkasan; tab awal dihitung di server (`searchParams` → `initialTab` via `src/lib/admin-tabs.ts`) sehingga tidak ada kilatan Ringkasan sebelum tab tujuan tampil
Detail lengkap: `docs/05-roadmap-tasks.md`.

## 4. Peta Dokumen
| File | Isi | Kapan dibaca |
|---|---|---|
| `docs/01-design-system.md` | Warna, font, token Tailwind, komponen, motion, aksesibilitas | Sebelum membuat UI apa pun |
| `docs/02-content-data.md` | Data resmi dari brosur, copywriting, data yang belum terverifikasi | Sebelum menulis teks/angka |
| `docs/03-sitemap-wireframe.md` | Navigasi, footer, wireframe tiap halaman | Sebelum membuat halaman |
| `docs/04-tech-architecture.md` | Struktur folder, konvensi kode, SEO, performa, deploy | Sebelum menulis kode |
| `docs/05-roadmap-tasks.md` | Fase & checklist tugas | Awal & akhir tiap sesi |
| `docs/06-admin-architecture.md` | Arsitektur Role Admin Opsi B (MySQL Hostinger, Drizzle, Auth, R2) | Sebelum membangun modul `/admin` |
| `docs/reference/` | Konsep awal, audit PSB + spesifikasi PPDB v2, brief untuk pengelola PSB, scan brosur | Referensi/alasan di balik keputusan |

## 5. Aturan Kerja (wajib)
1. **Mobile-first**: desain & uji di lebar 360px dulu, lalu 768px & 1280px.
2. **Satu CTA primer per layar**. CTA primer = tombol emas, teks gelap.
3. **Jangan**: hero slider/carousel, autoplay audio/video, pop-up saat halaman dibuka, running text, foto stok non-lokal, ornamen kaligrafi berlebihan, teks putih di atas emas.
4. **Jangan mengarang fakta** (angka santri, prestasi, alumni, akreditasi). Jika belum ada data → tampilkan placeholder bertanda `TODO(data)` di kode, bukan angka fiktif.
5. Data bertanda ⚠️ di `docs/02-content-data.md` **belum boleh tampil** sebelum dikonfirmasi klien (atau tampil dengan catatan).
6. Aksesibilitas minimal **WCAG 2.2 AA**: kontras, fokus terlihat, target sentuh ≥ 44–48px, alt text, heading berurutan.
7. Performa: LCP ≤ 2,5 dtk di 4G, JS seminimal mungkin (Server Components by default).
8. Setiap selesai sesi: **perbarui §3 Status** di file ini dan checklist di `docs/05-roadmap-tasks.md`.
9. Komit kecil & deskriptif (Bahasa Indonesia/Inggris konsisten), contoh: `feat(beranda): section hero + badge status PSB`.

## 6. Skill AI yang Relevan
Baca `SKILL.md` terkait sebelum mengerjakan bagian tersebut (path: `C:\Users\Gesitwidyatsmo\.agents\skills\<nama>\SKILL.md`):
| Pekerjaan | Skill |
|---|---|
| Desain & implementasi UI | `frontend-design`, `ui-skills`, `web-design-guidelines`, `design-spells` |
| Next.js / React | `nextjs-best-practices`, `react-patterns`, `react-component-performance` |
| Tailwind | `tailwind-patterns` |
| Aksesibilitas | `ui-a11y`, `wcag-audit-patterns` |
| SEO & data terstruktur | `seo-audit`, `schema-markup`, `geo-fundamentals` |
| Performa | `performance-profiling` |
| Konversi halaman PPDB | `page-cro`, `analytics-tracking` |
| Copywriting | `avoid-ai-writing`, `ux-copy` |
| Uji end-to-end | `webapp-testing` |
| Shell Windows | `powershell-windows`, `windows-shell-reliability` |

## 7. Kontak & Pihak Terkait
- Pemilik proyek/website: pengguna (pemegang domain tebuireng4.com — akses akun Niagahoster sedang dipulihkan).
- Sistem PSB lama: dikelola pihak lain → kirim `docs/reference/brief_perbaikan_psb.md`.
- Domain tebuireng4.com: registrar Hostinger, DNS Niagahoster, berlaku s.d. **28 Juni 2028**.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->
