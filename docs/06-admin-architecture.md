# 06 — Arsitektur Role Admin & CMS (Opsi B)

Dokumen ini menjadi panduan implementasi **Fase 3 — Role Admin & Manajemen Konten Dinamis** untuk Website Pondok Pesantren Tebuireng 4 Al-Ishlah, sekaligus menjadi fondasi infrastruktur **PPDB v2**.

---

## 1. Pilihan Stack
| Lapisan | Teknologi | Alasan |
|---|---|---|
| Runtime & UI | **Next.js App Router (SSR + Cache)** + **TypeScript** + **Tailwind CSS v4** | Satu codebase dengan website publik, mendukung Server Actions & Route Handlers |
| Database | **MySQL (Hostinger)** + **Drizzle ORM** (`drizzle-orm/mysql2`) + `mysql2` | Ringan tanpa binary query engine berat, kompatibel penuh dengan shared/cloud MySQL Hostinger |
| Autentikasi | **Cookie Session (`HttpOnly` + HMAC-SHA256)** + `crypto.scrypt` + DB `sessions` | Tanpa ketergantungan addon native; mendukung pencabutan sesi & audit user |
| Storage Media | **Cloudflare R2** (`@aws-sdk/client-s3` + presigned URL) | Gratis egress, CDN Cloudflare cepat untuk foto galeri/kabar, siap menyimpan berkas PPDB v2 |
| Validasi Input | **Zod** | Validasi payload API, tipe file, format nomor WA (`628...`), dan tanggal ISO |

---

## 2. Catatan Hosting & Koneksi MySQL Hostinger
1. **Melepas Static Export (saat UI `/admin` & `/api/admin/*` mulai dibuat di Poin 2)**:
   - Hapus `output: "export"` di `next.config.ts` dan script `postbuild` (`scripts/sync-export-rsc.mjs`) di `package.json`.
   - Hapus `export const dynamic = "force-static"` di `src/app/sitemap.ts` agar slug `/kabar/[slug]` terbaru langsung masuk sitemap.
   - Tambahkan domain custom R2 (mis. `media.tebuireng4.com`) ke `images.remotePatterns` di `next.config.ts`.
2. **Koneksi Hostinger MySQL**:
   - Jika Next.js berjalan di **Vercel (Node.js runtime)** dan MySQL di **Hostinger**, aktifkan **Remote MySQL** di hPanel Hostinger.
   - Gunakan connection pool kecil (`DB_CONNECTION_LIMIT=5`) karena batas koneksi serentak shared/cloud MySQL Hostinger terbatas (±25–50 koneksi).
   - *(Alternatif)* Jika ingin latency MySQL < 1 ms tanpa Remote MySQL, host aplikasi Next.js di VPS/Cloud Hostinger yang mendukung Node.js 20+.
3. **Strategi Cache Halaman Publik (Wajib)**:
   - Halaman publik (`/`, `/psb`, `/profil`, `/jenjang/[unit]`, `/kepesantrenan`, `/galeri`, `/kabar`, `/kontak`) **tidak boleh** melakukan query MySQL mentah di setiap request pengunjung.
   - Baca data melalui `src/lib/repositories/*` yang dibungkus cache Next.js (`unstable_cache` / `'use cache'` + tag per domain seperti `site`, `psb`, `fees`, `kabar`, `gallery`, `units`, `schedule`, `faq`) dengan **fallback otomatis ke `src/data/*.ts`** jika database belum terhubung/kosong.
   - Setiap mutasi di Server Action / Route Handler Admin memanggil `revalidateTag(tag, "max")` atau `updateTag(tag)` (konvensi Next.js 16) sehingga perubahan tampil seketika tanpa membebani database.

---

## 3. Skema Database (`src/db/schema.ts`)

| Tabel | Fungsi | Kolom Kunci |
|---|---|---|
| `users` | Akun admin pondok | `id`, `name`, `email` (unique), `password_hash`, `role` (`super_admin` \| `admin_psb` \| `admin_humas`), `is_active`, `last_login_at` |
| `sessions` | Sesi login aktif | `id`, `user_id` (FK), `token_hash` (SHA-256), `expires_at`, `ip_address`, `user_agent` |
| `login_attempts` | Rate limiting brute-force | `id`, `identifier` (`ip\|email`), `attempts`, `locked_until` |
| `audit_logs` | Jejak perubahan sensitif | `id`, `user_id`, `user_email`, `action`, `entity_type`, `entity_id`, `before_json`, `after_json`, `ip_address` |
| `site_settings` | Pengaturan global per `setting_key` | `site_identity`, `social_links`, `hero_presets`, `hero_active_settings`, `hero_copy`, `closing_cta_copy`, `trust_bar_items`, `why_us_items`, `facilities`, `visi_misi`, `founding_history`, `history_stats`, `site_media`, `madrasah_diniyah`, `tradisi_items`, `wa_templates` |
| `education_units` | Data SMPIT, SMAIT, Salaf | `slug`, `name`, `short_name`, `level_label`, `target_audience`, `tagline`, `summary`, `logo_json`, `hero_image_json`, `focus_json`, `curriculum_formal`, `curriculum_diniyah`, `legalitas_json`, `special_note` |
| `psb_config` | Pengaturan umum PSB | `academic_year`, `portal_url`, `form_url`, `status_url`, `payment_info_json`, `offline_registration_json`, `transfer_student_json`, `requirements_json`, `steps_json` |
| `psb_waves` | Gelombang I, II, dst. | `id`, `nama`, `daftar_mulai`, `daftar_selesai`, `tes`, `pengumuman`, `daftar_ulang_json` |
| `fee_items` | Komponen rincian biaya | `id`, `label`, `amount_smpit`, `amount_smait`, `amount_salaf`, `note`, `unconfirmed_units_json`, `sort_order` |
| `fee_config` | Biaya global & ketentuan | `biaya_pendaftaran`, `syahriyah_per_bulan`, `syahriyah_note`, `brochure_total_json`, `alumni_internal_json`, `fee_terms_json` |
| `packing_guides` | Perlengkapan Putra/Putri | `gender` (`putra` \| `putri`), `label`, `summary`, `required_items_json`, `prohibited_items_json` |
| `contacts` | Daftar panitia & WA utama | `id`, `name`, `role`, `phone_display`, `wa_number`, `is_official_website_wa`, `sort_order` |
| `kabar_posts` | Berita, pengumuman, prestasi | `id`, `slug`, `title`, `category`, `date_label`, `excerpt`, `content_json`, `image_json`, `action_link_json`, `status` (`draft` \| `published`), `is_pinned`, `published_at` |
| `gallery_items` | Foto galeri & Beranda | `id`, `title`, `category`, `filter_group`, `aspect_class`, `r2_key`, `image_src`, `width`, `height`, `alt`, `is_cutout`, `sort_order`, `is_visible` |
| `schedule_activities` | Jadwal harian/mingguan/tahunan | `id`, `kind` (`daily` \| `weekly` \| `annual`), `time_label`, `activity`, `is_highlight`, `sort_order` |
| `programs` | Program & ekstrakurikuler | `id`, `title`, `category`, `description`, `image_json`, `sort_order` |
| `faq_items` | FAQ Umum & PSB | `id`, `question`, `answer`, `scope` (`umum` \| `psb`), `sort_order` |
| `leadership_profiles` | Pengasuh & Kepala Unit | `id`, `name`, `role`, `unit_slug`, `bio`, `photo_json`, `is_visible`, `sort_order` |
| `testimonials` | Testimoni wali & alumni | `id`, `author_name`, `relation_label`, `city`, `quote`, `verified`, `is_visible`, `sort_order` |

---

## 4. Matriks Role & Keamanan (`src/lib/auth/`)

| Role | Hak Akses |
|---|---|
| `super_admin` | Seluruh modul, manajemen akun admin, audit log, mode Hero (`psb`/`profil`), legalitas, rekening bank, biaya, kontak utama |
| `admin_psb` | Gelombang PSB, biaya & ketentuan, syarat berkas, perlengkapan Putra/Putri, kontak panitia, FAQ |
| `admin_humas` | Kabar/berita/prestasi, galeri foto, agenda/jadwal kepesantrenan, profil pengasuh, testimoni |

Aturan keamanan:
- **Proteksi rute Next.js 16**: gunakan konvensi `src/proxy.ts` (pengganti `middleware.ts` di Next.js 16) untuk mengarahkan request `/admin/*` tanpa cookie sesi ke `/admin/login`.
- **Verifikasi server-side wajib**: setiap Server Action & Route Handler wajib memanggil `requireAdminPermission(...)` (cek cookie + hash token di tabel `sessions` + status `users.is_active`).
- **Audit Log**: perubahan pada `payment_info` (rekening bank), `fee_items` / `fee_config`, `contacts` (`isOfficialWebsiteWa`), dan `hero_active_settings` wajib mencatat `before_json` & `after_json` di `audit_logs`.
- **Pengaman konten**:
  - Peringatan otomatis jika penjumlahan `fee_items` berbeda dari `brochure_total_json`.
  - Input nomor WA dinormalisasi/divalidasi format `628...`.
  - Field `verified: false` pada NPSN/akreditasi/testimoni tidak ditampilkan sebagai fakta resmi tanpa penanda verifikasi.

---

## 5. Alur Upload Media ke Cloudflare R2 (`src/lib/r2.ts`)
1. Browser di halaman `/admin` mengompresi foto ke **WebP** (lebar maks `1600px`) dan membaca dimensi `width` & `height` untuk mencegah CLS.
2. Client meminta *presigned PUT URL* via `POST /api/admin/media/presign` (cek izin `media:upload`, batas ukuran `2 MB`, whitelist MIME `image/webp|jpeg|png|avif`).
3. Client mengunggah file langsung ke R2 menggunakan URL bertanda tangan (`Cache-Control: public, max-age=31536000, immutable`) di key `{folder}/{yyyy}/{mm}/{uuid}.{ext}`.
4. `R2ImageUploader` menampilkan preview gambar beserta badge status **"Tersimpan di R2"** (jika `r2Key` ada) atau **"Gambar lokal / belum di R2"**.
5. Metadata (`r2Key`, `publicUrl`, `width`, `height`, `alt`) disimpan ke MySQL (`gallery_items`, `kabar_posts`, `site_settings`, dsb.).
6. Saat item dihapus atau fotonya diganti, server memanggil `deleteR2Object(oldKey)` setelah simpan sukses agar tidak ada file yatim di R2 (error hapus ditangkap & di-log tanpa menggagalkan respons).
7. Editor (`HeroEditor`, `GalleryEditor`, `KabarEditor`) melacak key upload yang belum tersimpan (`pendingR2KeysRef`); jika edit dibatalkan, simpan gagal, atau halaman ditinggalkan, objek yatim dihapus via `POST /api/admin/media/delete` (izin `media:upload`, validasi `isR2UploadKey` + audit log) atau `deletePendingR2Object(s)` di client, lalu preview dipulihkan ke foto tersimpan (`savedImageRef`/`savedHeroImageRef`).

---

## 6. Perintah Setup Lokal / Staging
1. Salin `.env.example` ke `.env.local` dan lengkapi `DATABASE_URL`, `AUTH_SECRET`, `ADMIN_SEED_*`, dan `R2_*`.
2. Dorong skema ke MySQL Hostinger:
   ```powershell
   npm run db:push
   ```
3. Isi data awal dari `src/data/*.ts` dan buat akun `super_admin`:
   ```powershell
   npm run db:seed
   ```
4. Buka Drizzle Studio jika ingin memeriksa isi tabel:
   ```powershell
   npm run db:studio
   ```
