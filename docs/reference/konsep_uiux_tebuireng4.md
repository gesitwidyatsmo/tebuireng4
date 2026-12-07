# Konsep UI/UX Website — Tebuireng 4 Al-Ishlah
**Unit:** SMA · SMP · Salaf | **Tujuan:** Konversi PPDB online + citra modern & terpercaya | **Audiens:** Orang tua kelas menengah (mayoritas akses via HP) & calon santri

> [!NOTE]
> **Update 7 Des 2026:** Nama unit (SMPIT/SMAIT/Salaf + Madrasah Diniyah), biaya, jadwal, dan copywriting hero berbasis data asli sudah diperbarui di [audit_ppdb_dan_redesain.md](audit_ppdb_dan_redesain.md) §5–§6. Jika ada yang berbeda, dokumen tersebut yang berlaku.

> [!IMPORTANT]
> **Asumsi kerja:** sekolah berbasis pesantren (santri mukim/boarding). Kalau ada unit yang *non-boarding*, bagian "Sehari di Pesantren" dan biaya asrama perlu disesuaikan per unit.

---

## 0. Prinsip Desain (pegangan untuk semua keputusan)

| Prinsip | Artinya di website ini |
|---|---|
| **Kepercayaan dulu, baru estetika** | Orang tua menitipkan anak 24 jam. Mereka mencari bukti: legalitas, sanad Tebuireng, keamanan, biaya, dan alumni. Bukan animasi. |
| **Mobile-first, sungguhan** | ±80% orang tua membuka dari HP, sering lewat link WhatsApp. Desain layar 360px dulu, baru desktop. |
| **Satu tujuan per halaman** | Setiap halaman harus berujung ke satu CTA: *Daftar*, atau *Tanya via WhatsApp*. |
| **Jujur soal 3 jenjang** | SMA, SMP, dan Salaf punya audiens & syarat berbeda. Jangan dicampur dalam satu formulir atau satu halaman generik. |

---

## 1. Struktur Navigasi

### 1.1 Navbar (Desktop)
Maksimal **5 menu + 1 tombol CTA**. Lebih dari itu, orang tua akan "tersesat".

```
[Logo Tebuireng 4 Al-Ishlah]   Profil ▾   Jenjang ▾   Kepesantrenan   Kabar   Kontak    [ Daftar PPDB 2027 ]
```

| Menu | Isi dropdown / halaman |
|---|---|
| **Profil** | Tentang Kami & Sanad Tebuireng · Visi-Misi · Pengasuh & Asatidz · Legalitas & Akreditasi · Fasilitas |
| **Jenjang** | SMP · SMA · Salaf (masing-masing halaman landing sendiri: kurikulum, program, biaya, syarat, CTA daftar unit tsb.) |
| **Kepesantrenan** | Kegiatan harian, Tahfidz, Kajian Kitab, Bahasa, Asrama & Kesehatan, Aturan kunjungan |
| **Kabar** | Berita, Prestasi, Galeri (gabung jadi satu, pakai filter tab) |
| **Kontak** | Alamat + Maps, WhatsApp per unit, jam layanan |
| **Daftar PPDB** (tombol) | Halaman landing PPDB (bukan langsung ke formulir) |

> [!WARNING]
> **Kritik umum yang sering terjadi:** menu "Visi-Misi", "Struktur Organisasi", "Sambutan Kepala Sekolah", "Sarana Prasarana", "Ekskul", "Download" dijadikan menu utama terpisah. Ini pola website dinas, bukan website marketing. Orang tua tidak membuka website untuk melihat bagan struktur organisasi. Pindahkan semuanya ke dalam dropdown atau footer.

### 1.2 Navbar (Mobile)
- **Header sticky tipis (56px):** Logo kiri · Tombol `Daftar` kecil · ikon menu (hamburger) kanan.
- **Bottom action bar sticky** (muncul setelah scroll 1 layar):
  `[ 💬 Tanya via WA ]  [ Daftar PPDB → ]` — dua tombol dalam jangkauan ibu jari.
- Menu hamburger dibuka sebagai **full-screen sheet**, dengan accordion untuk "Jenjang" & "Profil", serta nomor WA di bagian bawah.

### 1.3 Footer
| Kolom 1 — Identitas | Kolom 2 — Jenjang | Kolom 3 — Informasi | Kolom 4 — Hubungi |
|---|---|---|---|
| Logo, 1 kalimat positioning, badge "Bagian dari Jaringan Pesantren Tebuireng", ikon media sosial | SMP · SMA · Salaf · PPDB | Tentang · Pengasuh · Legalitas · Kabar · FAQ · Kebijakan Privasi | Alamat (link Maps) · WA per unit · Email · Jam layanan |

Baris paling bawah: © 2027 Yayasan … · NPSN/NSM per unit (menambah kepercayaan, tidak perlu menjadi menu).

---

## 2. Wireframe Homepage (Section-by-Section)

Urutan ini disusun mengikuti **pertanyaan di kepala orang tua**: *"Ini sekolah apa? → Bisa dipercaya? → Cocok untuk anak saya? → Anak saya akan aman & berkembang? → Berapa biayanya? → Bagaimana cara daftar?"*

```mermaid
flowchart TD
    A["1. Hero + Status PPDB"] --> B["2. Trust Bar"]
    B --> C["3. Pilih Jenjang"]
    C --> D["4. Kenapa Kami"]
    D --> E["5. Sehari di Pesantren"]
    E --> F["6. Program Unggulan"]
    F --> G["7. Prestasi & Alumni"]
    G --> H["8. Testimoni Wali Santri"]
    H --> I["9. Biaya Transparan"]
    I --> J["10. Alur PPDB 4 Langkah"]
    J --> K["11. FAQ"]
    K --> L["12. CTA Penutup"]
    L --> M["Footer"]
```

### Section 1 — Hero
```
┌──────────────────────────────────────────────┐
│ [Badge: 🟢 PPDB 2027/2028 Gelombang 1 DIBUKA · sisa 23 hari] │
│                                              │
│  H1: Sanad Keilmuan Tebuireng,               │
│      Bekal Masa Depan Ananda.                │
│                                              │
│  Sub: Pendidikan SMP, SMA & Salaf terpadu    │
│  dengan tahfidz, kitab kuning, dan sains —   │
│  dalam lingkungan pesantren yang aman.       │
│                                              │
│  [ Daftar PPDB Sekarang ]  [ Lihat Biaya ]    │
│                                              │
│  [Foto ASLI santri belajar / mengaji, natural]│
└──────────────────────────────────────────────┘
```
**Alternatif headline (uji A/B):**
1. *"Ilmu yang Mencerdaskan, Adab yang Menenangkan Hati Orang Tua."* — menyasar emosi (rasa aman).
2. *"Hafal Al-Qur'an, Paham Kitab, Siap Kuliah."* — menyasar hasil konkret.
3. *"Warisan Tebuireng, Dikelola dengan Cara Modern."* — menyasar citra modern + heritage.

**CTA:** Primer `Daftar PPDB 2027` · Sekunder `Lihat Biaya & Jadwal` (atau `Konsultasi via WhatsApp`).

> [!CAUTION]
> **Hindari image slider/carousel di hero.** Data UX konsisten menunjukkan slide ke-2 dst. hampir tidak dilihat, memperberat loading di HP, dan membuat pesan utama tidak fokus. Gunakan **1 foto kuat + 1 pesan**. Hindari juga foto stok bule/non-lokal — orang tua langsung merasa "ini bukan sekolah sungguhan".

### Section 2 — Trust Bar (strip angka & logo)
`Berdiri sejak 19xx` · `Akreditasi A` · `1.200+ santri` · `Alumni di PTN & Timur Tengah` · logo afiliasi Tebuireng / Kemenag / Kemendikbud.
Angka harus **nyata & bisa diverifikasi** — angka yang dibesar-besarkan justru merusak kepercayaan kelas menengah yang kritis.

### Section 3 — Pilih Jenjang (3 kartu)
| SMP | SMA | Salaf |
|---|---|---|
| Usia 12–15 · fokus fondasi akhlak, tahfidz juz 30, sains dasar | Usia 15–18 · persiapan PTN/kuliah luar negeri + kajian kitab | Fokus kitab kuning & tafaqquh fiddin, sistem klasikal pesantren |
| `Lihat Program SMP →` | `Lihat Program SMA →` | `Lihat Program Salaf →` |

Ini adalah **percabangan paling penting** — setelah ini, pengalaman pengguna harus spesifik ke jenjang.

### Section 4 — Kenapa Tebuireng 4 Al-Ishlah? (3–4 poin)
Format: ikon + judul pendek + 1 kalimat bukti.
- **Sanad Keilmuan Jelas** — tersambung ke tradisi Pesantren Tebuireng.
- **Kurikulum Terpadu** — nasional + kepesantrenan, tanpa saling mengorbankan.
- **Pengasuhan 24 Jam** — musyrif/ah per asrama, rasio 1:20 (contoh), klinik kesehatan.
- **Siap Kuliah** — program bimbingan PTN, bahasa Arab & Inggris aktif.

> [!TIP]
> Poin generik seperti "Guru Profesional" dan "Fasilitas Lengkap" itu klaim yang dimiliki semua sekolah. Selalu sertakan **angka atau bukti** spesifik.

### Section 5 — Sehari di Pesantren (Timeline)
Garis waktu vertikal 04.00 → 21.30: Qiyamul lail → Subuh & tahfidz → Sekolah formal → Istirahat → Kajian kitab → Olahraga → Belajar malam → Tidur.
**Ini section "senjata rahasia".** Kecemasan terbesar orang tua yang baru pertama kali memondokkan anak adalah "anak saya nanti ngapain saja?". Section ini menjawabnya secara visual.

### Section 6 — Program Unggulan
Kartu horizontal (scroll samping di HP): Tahfidz · Kajian Kitab Kuning · Bahasa Arab & Inggris · Sains & Olimpiade · Kewirausahaan/Life Skill. Tiap kartu ada foto asli + target capaian.

### Section 7 — Prestasi & Alumni
- 3–4 prestasi terbaru (lomba, hafalan, olimpiade).
- Profil alumni: foto, nama, angkatan, "Sekarang: Mahasiswa UGM / Al-Azhar Kairo". Ini bukti hasil paling kuat.

### Section 8 — Testimoni Wali Santri
Video pendek 30–60 detik (thumbnail + tombol play, **bukan autoplay**) atau kutipan + foto + nama + kota asal. Testimoni dari wali santri jauh lebih efektif daripada testimoni dari siswa untuk audiens ini.

### Section 9 — Biaya yang Transparan
Tabel ringkas per jenjang: Biaya pendaftaran · Uang pangkal · SPP+makan+asrama per bulan · `Unduh rincian lengkap`.
> [!IMPORTANT]
> Banyak sekolah menyembunyikan biaya agar calon pendaftar menghubungi admin. Untuk kelas menengah, ini justru **menurunkan konversi** — mereka butuh menghitung dulu sebelum berkomitmen. Tampilkan biaya secara terbuka, beri info beasiswa/cicilan jika ada.

### Section 10 — Alur PPDB 4 Langkah
`① Isi Formulir (±10 menit)` → `② Bayar Pendaftaran` → `③ Tes & Wawancara` → `④ Pengumuman & Daftar Ulang`
Lengkap dengan tanggal gelombang. CTA: `Mulai Pendaftaran`.

### Section 11 — FAQ (accordion, 6–8 pertanyaan)
Boleh menggunakan HP? · Jadwal kunjungan/penjengukan? · Kalau anak sakit? · Bisa pindah jenjang? · Ada beasiswa? · Apa beda SMA dan Salaf? · Seberapa ketat aturan pondok?

### Section 12 — CTA Penutup
Latar hijau tua + pola geometris tipis.
**"Kursi Gelombang 1 Terbatas. Amankan Tempat Ananda Hari Ini."**
`[ Daftar PPDB 2027 ]`  `[ 💬 Tanya Admin via WhatsApp ]`

> [!NOTE]
> **Berita/Kabar** sengaja tidak dimasukkan ke homepage atau cukup diletakkan sebagai strip kecil 3 kartu sebelum footer. Section berita yang terakhir diperbarui 8 bulan lalu adalah *sinyal ketidakpercayaan* — masukkan hanya jika admin sanggup mengisi minimal 2x sebulan.

---

## 3. Sistem Desain

### 3.1 Palet Warna — "Islami yang Modern, Bukan Ramai"
Kritik: "warna khas islami" sering diterjemahkan sebagai hijau terang + emas mengilap + ornamen kaligrafi di semua tempat. Hasilnya terlihat jadul dan murahan. Solusinya adalah menggunakan **hijau zamrud gelap yang tenang + emas kunyit sebagai aksen + latar krem hangat**.

| Peran | Nama | HEX | Penggunaan |
|---|---|---|---|
| **Primary** | Zamrud Tebuireng | `#0B5D4B` | Header, link, ikon, section gelap |
| Primary Dark | Hijau Malam | `#063B30` | Footer, hover, latar CTA penutup |
| Primary Soft | Hijau Embun | `#E3F0EB` | Latar kartu/badge, highlight |
| **Secondary / Accent** | Emas Kunyit | `#D4A72C` | **Tombol CTA utama** (teks gelap), ornamen, garis aksen |
| Accent Hover | Emas Tua | `#B88A16` | Hover tombol CTA |
| **Background** | Krem Gading | `#FAF7F0` | Latar halaman utama |
| Surface | Putih | `#FFFFFF` | Kartu, formulir |
| Text Primary | Arang | `#1C2421` | Teks utama |
| Text Muted | Abu Batu | `#5B6661` | Teks keterangan |
| Border | Pasir | `#E6E0D3` | Garis pembatas, outline input |
| Success / Error / Warning | — | `#1E8E5A` / `#C0392B` / `#E08E0B` | Status formulir PPDB |

**Aturan penting:**
- Tombol CTA = **latar emas `#D4A72C` + teks `#1C2421`** (kontras ±8:1). **Jangan pakai teks putih di atas emas** — gagal standar kontras WCAG dan sulit dibaca di bawah sinar matahari.
- Komposisi warna 60-30-10: 60% krem/putih, 30% hijau, 10% emas. Emas hanya digunakan untuk hal yang harus diklik atau disorot.

### 3.2 Tipografi (Google Fonts)
| Peran | Font | Bobot | Alasan |
|---|---|---|---|
| Heading | **Plus Jakarta Sans** | 700, 800 | Dirancang oleh desainer Indonesia, modern, tegas, dan terkesan "institusi terpercaya" |
| Body & UI | **Inter** | 400, 500, 600 | Sangat mudah dibaca di layar kecil dan form; angkanya jelas (penting untuk biaya/NIK) |
| Arab (ayat, hadits, nama program) | **Noto Naskh Arabic** (atau Amiri untuk nuansa klasik) | 400, 700 | Harakat jelas dan render stabil di Android |

**Skala (mobile → desktop):** H1 32→56px · H2 26→40px · H3 20→24px · Body **16px minimum** (18px untuk paragraf panjang) · line-height body 1.6.
> [!TIP]
> Opsi hemat performa: gunakan **Plus Jakarta Sans untuk semua teks** (1 keluarga font saja). Batasi maksimal 2 font Latin + 1 Arab, dan gunakan `font-display: swap`.

### 3.3 Gaya Komponen UI
- **Karakter:** *Clean, warm, calm.* Banyak ruang kosong (whitespace), foto asli berkualitas sebagai elemen visual utama.
- **Ornamen:** Pola geometris Islam (girih/bintang 8) dengan **opacity 4–8%** sebagai tekstur latar section gelap atau sudut kartu. Pola lengkung *mihrab/arch* digunakan sebagai *mask* bingkai foto hero/pengasuh — ini elemen pembeda yang elegan.
- **Radius:** kartu 16px · tombol & input 12px · badge *pill* (full rounded).
- **Tombol:** tinggi minimal 48px; Primer (emas, solid) · Sekunder (outline hijau) · Ghost (teks hijau + panah). Maksimal **1 tombol primer per layar**.
- **Kartu:** latar putih, border `#E6E0D3` 1px, bayangan sangat halus (`0 4px 20px rgba(6,59,48,.06)`), efek hover naik 2px (desktop saja).
- **Ikon:** Lucide atau Phosphor (garis 1.5–2px, konsisten). Hindari mencampur ikon 3D/clipart.
- **Foto:** cahaya alami, wajah santri tersenyum, aktivitas nyata. Gunakan *color grading* hangat yang konsisten.
- **Motion:** fade/slide-up halus 200–300ms saat elemen muncul di layar. Tanpa parallax berat, tanpa preloader.

> [!CAUTION]
> **Jangan:** memutar murottal/nasyid otomatis, memunculkan pop-up banner PPDB layar penuh saat halaman dibuka, atau menggunakan running text. Ketiganya menurunkan kesan profesional dan sangat mengganggu di HP.

---

## 4. UX Alur PPDB Mobile-First

### 4.1 Alur Utama
```mermaid
flowchart TD
    A["Landing PPDB: jadwal, biaya, syarat, checklist dokumen"] --> B["Pilih Jenjang: SMP / SMA / Salaf"]
    B --> C["Verifikasi No. WhatsApp via OTP (sekaligus jadi akun)"]
    C --> D["Formulir Bertahap: 4 langkah + autosave"]
    D --> E["Review Ringkasan"]
    E --> F["Bayar: QRIS / Virtual Account"]
    F --> G["Halaman Sukses + Kode Pendaftaran + Notifikasi WA"]
    G --> H["Dashboard Status: Tes, Pengumuman, Daftar Ulang"]
```

### 4.2 Fitur UX Wajib
**Sebelum Mengisi Formulir**
1. **Landing PPDB bukan langsung formulir.** Tampilkan: jadwal gelombang, biaya, syarat, dan **checklist dokumen yang perlu disiapkan** (KK, akta, rapor, pas foto) + estimasi waktu "±10 menit". Orang tua jadi tidak perlu berhenti di tengah jalan untuk mencari dokumen.
2. **Login dengan nomor WhatsApp + OTP**, bukan email + password. Banyak orang tua jarang membuka email dan sering lupa password.

**Saat Mengisi Formulir**
3. **Stepper 4 langkah** dengan progress bar: `Data Santri → Data Orang Tua → Sekolah Asal → Unggah Dokumen`. Satu layar = satu topik.
4. **Autosave + simpan & lanjutkan nanti.** Kirim link "lanjutkan pendaftaran" via WA jika formulir ditinggal. Ini dapat menyelamatkan banyak pendaftar yang hampir batal.
5. **Formulir dua fase:** Fase 1 hanya berisi ±12 field penting untuk mengamankan slot pendaftaran. Detail lain (riwayat kesehatan, data wali tambahan) diisi saat daftar ulang. *Setiap field tambahan akan menurunkan tingkat penyelesaian formulir.*
6. **Keyboard yang tepat:** `inputmode="numeric"` untuk NIK/NISN/No. HP, `type="tel"`, `autocomplete` untuk nama/alamat. Ukuran font input **minimal 16px** (agar iOS tidak *auto-zoom*).
7. **Validasi langsung di field (inline) dengan bahasa yang manusiawi:** "NIK harus 16 angka, saat ini baru 15", bukan "Input invalid".
8. **Tanggal lahir:** 3 dropdown (tgl/bln/thn) atau input native — hindari kalender *date picker* yang mengharuskan geser mundur 15 tahun.
9. **Alamat:** dropdown bertingkat Provinsi → Kab/Kota → Kecamatan dengan fitur pencarian.
10. **Opsi "Sama dengan data ayah"** untuk alamat ibu/wali — mengurangi pengisian berulang.

**Unggah Dokumen**
11. Tombol **"Ambil Foto"** (langsung membuka kamera) + "Pilih File". Lakukan kompresi gambar otomatis di sisi browser (foto HP 5MB → ±300KB). Tampilkan contoh foto yang benar dan salah.
12. Tampilkan *preview* + status ✅ per dokumen, dan izinkan **mengunggah nanti** untuk dokumen yang belum ada.

**Setelah Submit**
13. **Halaman ringkasan** sebelum kirim, dengan tombol "Ubah" di setiap bagian.
14. **Pembayaran QRIS / VA** dengan instruksi langkah demi langkah per bank + batas waktu yang jelas. Hindari konfirmasi "transfer manual + kirim bukti" karena rawan salah dan membebani admin.
15. **Halaman sukses yang menenangkan:** kode pendaftaran besar, tombol "Simpan Bukti (PDF)", "Tambah Jadwal Tes ke Kalender", dan **notifikasi otomatis ke WA**.
16. **Dashboard status** gaya tracking paket: `Terdaftar ✓ → Dibayar ✓ → Tes 12 Jan → Pengumuman → Daftar Ulang`.

**Sepanjang Proses**
17. **Tombol bantuan WhatsApp mengambang** dengan pesan otomatis berkonteks: *"Assalamu'alaikum, saya kesulitan di langkah Unggah Dokumen (SMA)…"*.
18. **Syarat per jenjang otomatis menyesuaikan** — calon santri Salaf tidak perlu diminta nilai rapor/NISN jika memang tidak disyaratkan.
19. **Pelacakan *funnel*** (GA4/Meta Pixel): ukur *drop-off* di setiap langkah agar tahu bagian mana yang membuat orang tua menyerah.

> [!WARNING]
> **Kritik untuk solusi instan:** Menggunakan link Google Form sebagai sistem PPDB memang murah dan cepat, tetapi (a) terlihat kurang profesional, (b) tidak bisa *autosave* atau melanjutkan pengisian, (c) unggah file mengharuskan login Google, dan (d) data *funnel* tidak terlacak. Solusi ini boleh dipakai untuk MVP gelombang pertama, tetapi rencanakan migrasi ke formulir buatan sendiri.

---

## 5. KPI yang Disarankan
| Metrik | Target Awal |
|---|---|
| Klik CTA "Daftar" dari homepage | ≥ 8% pengunjung |
| Tingkat penyelesaian formulir (mulai → submit) | ≥ 60% |
| Waktu rata-rata pengisian formulir | ≤ 12 menit |
| LCP (kecepatan loading) di HP 4G | ≤ 2,5 detik |
| Pendaftar dari kanal website vs. offline | Naik tiap gelombang |

---

## 6. Langkah Selanjutnya
1. Kumpulkan aset asli: foto profesional (santri, asrama, kelas, pengasuh), data angka, testimoni wali santri, dan rincian biaya per jenjang.
2. Buat *hi-fi mockup* Homepage + Landing PPDB (mobile dulu).
3. Lakukan uji coba formulir PPDB dengan 5 orang tua menggunakan HP mereka sendiri sebelum diluncurkan.
