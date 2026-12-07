# Audit Brosur & Sistem PSB + Rancangan PPDB v2
**Sumber:** Brosur PSB 2027/2028 (2 halaman) dan sistem yang sedang berjalan di https://psbtebuireng4.com (diperiksa 7 Des 2026: Beranda, Formulir, Cek Status, Syarat).

> [!IMPORTANT]
> **Waktu sangat mepet.** Gelombang I dibuka **4 Januari 2027**, yaitu **28 hari lagi**. Tidak realistis meluncurkan website baru + sistem PPDB v2 sebelum tanggal itu. Rekomendasi saya: **perbaiki cepat sistem lama dulu (Fase 0)**, lalu bangun website baru + PPDB v2 untuk **Gelombang II (3 April 2027)**. Lihat [Roadmap](#7-roadmap-bertahap).

---

## 1. Temuan Kritis: Informasi Saling Bertentangan

Ini masalah UX terbesar saat ini. Orang tua menerima informasi berbeda dari brosur, website PSB, dan halaman Syarat. Setiap kontradiksi berpotensi membuat orang tua bertanya lewat WA (beban admin naik) atau batal mendaftar.

| # | Topik | Brosur | Website PSB | Dampak |
|---|---|---|---|---|
| 1 | **Pendaftaran offline** | Bisa, Sabtu–Minggu 08.00–12.00 di Gedung Perpustakaan | Beranda: *"tidak menerima pendaftaran melalui kantor sekretariat"*. Syarat: offline di *"Gedung Pendidikan VI"* | Orang tua datang ke tempat yang salah, atau tidak datang sama sekali |
| 2 | **Urutan bayar** | Isi formulir dulu → transfer → konfirmasi via WA | Bukti transfer **wajib diunggah di dalam formulir** (bayar dulu). Halaman Syarat: unggah bukti via Cek Status | Tiga alur berbeda untuk satu proses yang sama |
| 3 | **Tahun ajaran** | 2027/2028 | Halaman Syarat masih **"Tahun Ajaran 2024 - 2025"** | Kesan website tidak terurus, sehingga kepercayaan turun |
| 4 | **Nomor kontak** | 4 nomor (Ust. Alif, Ikhsan, Ust. Dhiyah, Ust. Naafi). Nomor Ikhsan terbaca 0895-30**6**8-9106 | Beranda: 0895-30**8**8-9106. Syarat: **0823-2154-0000** | Orang tua bingung harus menghubungi siapa; perlu dicek nomor mana yang benar |
| 5 | **Dokumen** | Fotokopi fisik 9 jenis | Unggah file: Foto, KK, Bukti transfer saja; berkas fisik diserahkan ke sekretariat | Tidak jelas mana yang wajib digital, mana yang fisik, dan kapan diserahkan |
| 6 | **Jadwal Gel. I** | Daftar ulang *"31 – 15 Februari 2027"* | — | Rentang tanggal tidak valid (kemungkinan maksudnya 1–15 Feb) |
| 7 | **Jadwal Gel. II** | Tes 23 Mei, Pengumuman 24 Mei, **Daftar ulang 23–31 Mei** | — | Daftar ulang dimulai **sebelum** pengumuman |
| 8 | **Total biaya SMPIT** | Total Rp 4.600.000 | — | Jika seragam Rp 1.160.000 (sesuai tampilan di brosur), jumlah rinciannya **Rp 4.580.000**. Jika Rp 1.180.000, berarti hanya cetakan yang kurang jelas. Wajib dicek ulang sebelum dipublikasikan di web |

> [!TIP]
> **Solusi permanen: satu sumber kebenaran (*single source of truth*).** Jadwal gelombang, biaya per unit, syarat, dan kontak disimpan **satu kali** di panel admin PPDB. Website, halaman PPDB, dan PDF brosur digital mengambil data dari sana. Ketika ada perubahan, cukup diedit sekali dan semua kanal ikut berubah. Halaman Syarat yang masih menulis "2024-2025" adalah gejala konten yang ditulis manual (*hardcode*).

---

## 2. Audit Sistem PSB yang Berjalan

### 2.1 Yang Sudah Baik (pertahankan)
- Sudah sepenuhnya online, ada **Cek Status**, dan ada nomor pendaftaran.
- Ada **jalur Naik Tingkatan** untuk santri internal. Ini bagus, cukup diperhalus.
- Alamat sudah memakai dropdown bertingkat (Provinsi → Kab → Kec → Desa).
- Ada panduan ukuran seragam dan isian riwayat penyakit (penting untuk pesantren).

### 2.2 Masalah UX & Teknis (berdasarkan kode formulir)
| Prioritas | Temuan | Kenapa bermasalah | Perbaikan |
|---|---|---|---|
| 🔴 Tinggi | **Link WhatsApp rusak**: `wa.me/0895-3088-9106` | Format wa.me wajib `62…` tanpa tanda strip dan tanpa angka 0 di depan. Tombol WA kemungkinan besar **tidak berfungsi** | `https://wa.me/6289530889106?text=...` (setelah nomornya dipastikan) |
| 🔴 Tinggi | **Satu halaman panjang ±55 field**, ±40 di antaranya wajib | Di HP terasa seperti mengisi formulir pajak. Jika gagal di tengah jalan (sinyal hilang, reCAPTCHA kedaluwarsa), semua isian hilang | Formulir bertahap + *autosave* (lihat §3) |
| 🔴 Tinggi | **Tanggal lahir terisi otomatis `2014-12-07`** (formulir & Cek Status) | Orang tua yang tidak teliti akan mengirim tanggal lahir yang salah. Akibatnya **tidak bisa login Cek Status** karena kuncinya adalah tanggal lahir | Kosongkan nilai default |
| 🔴 Tinggi | Pendaftar diminta memilih **Kamar, Kuota Kamar, Biaya Pendaftaran, Status di Sekolah** | Ini keputusan panitia, bukan wali santri. Membingungkan dan berisiko salah isi | Pindahkan ke panel admin; hitung biaya otomatis berdasarkan unit |
| 🟠 Sedang | NIK, KK, NISN memakai `type="number"` | `maxlength` dan `pattern` **tidak berfungsi** pada `type=number`, muncul tombol panah naik/turun, dan bisa terisi format angka seperti "3.2e15" | `type="text" inputmode="numeric" pattern="\d{16}"` |
| 🟠 Sedang | Validasi NISN: pesan "10–12 digit", tetapi `pattern` mensyaratkan **11 digit** | NISN resmi berjumlah 10 digit, sehingga aturan dan pesan saling bertentangan | Validasi tepat 10 digit; **opsional untuk jalur Salaf** |
| 🟠 Sedang | **Email wajib** dan menjadi field pertama | Banyak wali santri tidak aktif menggunakan email, sehingga gagal di langkah pertama | Identitas utama = **nomor WhatsApp**; email opsional |
| 🟠 Sedang | Foto maksimal **300 KB** | Foto dari HP berukuran 2–8 MB; orang tua tidak tahu cara mengecilkannya | Kompresi otomatis di browser sebelum diunggah |
| 🟡 Rendah | Cek Status: instruksi *"format HHBBTTTT contoh 23002010"* | Membingungkan: ini format tanggal atau nomor pendaftaran? | Login dengan No. WA + OTP, atau tautan langsung (*magic link*) via WA |
| 🟡 Rendah | Salah ketik: "aploud", "Janis kelamin", "telfon", "prosedure", "Handpone", "sektretariat" | Menurunkan kesan profesional | Lakukan proofreading |
| 🟡 Rendah | Santri pindahan (brosur: *"harap datang ke pondok"*) tidak memiliki jalur online | Jalan buntu bagi calon pendaftar | Sediakan formulir **"Jadwalkan Kunjungan"** |

---

## 3. Rancangan Logika PPDB v2 — Sisi Pendaftar

### 3.1 Prinsip
1. **Pilih jalur dulu, baru isi formulir.** Sistem menyesuaikan field, syarat, dan biaya secara otomatis.
2. **Dua fase data.** Ambil data minimal untuk *mengamankan slot*, lalu lengkapi kemudian. Setiap field tambahan di awal = lebih banyak orang yang berhenti mengisi.
3. **WhatsApp sebagai tulang punggung**: login, notifikasi, pengingat, dan bantuan.
4. **Pembayaran terverifikasi otomatis.** Hilangkan alur "transfer → foto struk → kirim WA → tunggu admin".

### 3.2 Alur
```mermaid
flowchart TD
    S["Landing PPDB: jadwal, biaya, syarat"] --> J{"Pilih Jalur"}
    J -->|Santri Baru| U["Pilih Unit: SMPIT / SMAIT / Salaf + Putra/Putri"]
    J -->|"Naik Tingkat (internal)"| N["Masukkan NIS + tgl lahir, data otomatis terisi"]
    J -->|Pindahan| P["Form singkat + jadwalkan kunjungan"]
    U --> O["Verifikasi No. WA via OTP"]
    O --> F1["Fase 1: 12 data inti, nomor pendaftaran terbit"]
    N --> F1
    F1 --> B["Bayar Rp 180.000 via VA BSI / QRIS"]
    B --> F2["Fase 2: data lengkap + unggah dokumen"]
    F2 --> V["Verifikasi panitia"]
    V -->|Perlu perbaikan| F2
    V --> T["Kartu Tes digital + jadwal"]
    T --> H["Pengumuman di dashboard + WA"]
    H --> D["Daftar Ulang: tagihan sesuai unit, ukuran seragam, surat pernyataan"]
    D --> A["Santri Aktif: NIS terbit"]
```

### 3.3 Pembagian Field
| Fase | Field | Catatan |
|---|---|---|
| **Fase 1** (±5 menit) | Unit, Putra/Putri, Nama lengkap, Tempat & tgl lahir, NIK, NISN*, Sekolah asal, Nama ayah, Nama ibu, No. WA wali, Kab/Kota domisili | *NISN wajib untuk SMPIT/SMAIT, opsional untuk Salaf |
| **Fase 2** (setelah bayar, sebelum tes) | No. KK, NIK & pekerjaan & pendidikan ortu, penghasilan, alamat lengkap, anak ke/dari, saudara di pondok, riwayat penyakit, KIP/KIS | Bisa disimpan sebagian dan dilanjutkan nanti |
| **Unggah** | Foto 3×4 (putri berjilbab), KK, Akta, Identitas rapor, Ijazah/SKL, KTP ayah & ibu, KIP/KIS (jika ada) | Fotokopi fisik **cukup dibawa saat daftar ulang**, bukan saat mendaftar |
| **Daftar ulang** | Ukuran seragam & celana/rok, surat pernyataan (dicentang + tanda tangan digital) | Ukuran seragam baru dibutuhkan setelah dinyatakan lulus |

### 3.4 Validasi Cerdas (mengurangi kesalahan data)
- **NIK ↔ tanggal lahir ↔ jenis kelamin:** digit ke-7 s.d. 12 NIK menyimpan tanggal lahir (untuk perempuan, tanggal +40). Jika tidak cocok, tampilkan: *"Tanggal lahir di NIK tertulis 14-03-2014, apakah benar?"*
- **Deteksi duplikat** berdasarkan NIK, untuk mencegah satu anak terdaftar dua kali.
- **Usia sesuai unit:** beri peringatan halus (tidak memblokir) jika usia di luar rentang yang wajar.
- **Format nomor WA:** otomatis diubah ke format `62…`.

### 3.5 Pembayaran
| Opsi | Kelebihan | Kekurangan |
|---|---|---|
| ✅ **Payment gateway** (VA BSI + QRIS) | Verifikasi otomatis dalam hitungan detik, status langsung berubah, tidak perlu bukti transfer | Ada biaya per transaksi (±Rp 3–5 rb, bisa dimasukkan ke biaya) |
| ⚠️ **Transfer manual + kode unik** (misal Rp 180.**037**) | Murah, mudah dicocokkan dengan mutasi rekening | Admin tetap mencocokkan manual |
| ❌ Transfer + kirim foto struk via WA (alur saat ini) | — | Rawan tercecer, lambat, dan membebani admin |

> [!NOTE]
> Karena rekening yayasan di **BSI**, pastikan payment gateway yang dipilih mendukung VA BSI dan berprinsip syariah jika itu menjadi pertimbangan yayasan.

### 3.6 Dashboard Wali Santri (pengganti "Cek Status")
Tampilan progres seperti lacak paket:
`✅ Terdaftar → ✅ Dibayar → ⏳ Berkas (2 dari 7) → Tes 31 Jan → Pengumuman 1 Feb → Daftar Ulang`
Setiap langkah memiliki **satu tombol aksi berikutnya** + tombol *"Tanya Panitia via WA"* dengan pesan otomatis yang sudah berisi nomor pendaftaran.

---

## 4. Rancangan PPDB v2 — Sisi Pengelola (Admin)

| Modul | Fungsi | Masalah yang diselesaikan |
|---|---|---|
| **Pengaturan Gelombang** | Tanggal, kuota per unit & putra/putri, biaya per unit, syarat per unit, kontak | Info tidak pernah bertentangan lagi; tidak ada lagi tulisan "2024-2025" |
| **Dashboard Funnel** | Jumlah: mulai → fase 1 → bayar → berkas lengkap → tes → lulus → daftar ulang, per unit & per gelombang. Juga sebaran asal kab/kota | Tahu titik di mana pendaftar berhenti dan wilayah promosi yang efektif |
| **Antrean Verifikasi** | Berkas & pembayaran ditampilkan sebagai kartu: *Setujui* / *Minta Perbaikan* (pilih alasan dari template) | Wali santri otomatis menerima WA: *"Foto KK buram, mohon unggah ulang"* |
| **Manajemen Tes** | Jadwal & ruang, cetak/kirim kartu tes ber-QR, input nilai oleh penguji, kelulusan massal | Pengumuman serentak tanpa rekap manual di Excel |
| **Penempatan Kamar** | Admin membagi kamar **setelah daftar ulang**, dengan memperhatikan kuota & unit | Pendaftar tidak lagi memilih kamar sendiri |
| **Keuangan** | Status bayar pendaftaran & daftar ulang (wajib lunas), rekap per unit, ekspor untuk bendahara | Rekonsiliasi lebih cepat |
| **Rekap Logistik** | Rekap ukuran seragam, jumlah kasur & almari per unit/gender | Bisa langsung dipesan ke vendor |
| **Ekspor Data** | Excel siap impor untuk Dapodik/EMIS, buku induk | Data tidak diketik ulang |
| **Peran & Log** | Ketua panitia, bagian pendaftaran, bendahara, penguji; semua perubahan tercatat | Jelas siapa mengubah apa |
| **Notifikasi WA otomatis** | Pengingat formulir belum selesai (H+1), pengingat bayar, H-1 tes, pengumuman, tenggat daftar ulang | Kunci peningkatan konversi tanpa menambah tenaga admin |

> [!WARNING]
> **Satu nomor WA resmi PSB**, bukan 4–5 nomor pribadi. Gunakan WhatsApp Business (idealnya API resmi) yang bisa dipegang beberapa panitia sekaligus. Nomor pribadi berganti setiap tahun, tidak ada riwayat percakapan yang tersimpan, dan pesan masuk di luar jam kerja ikut mengganggu panitia.

---

## 5. Penyajian Biaya di Website

Data dari brosur, disusun ulang supaya orang tua bisa **menghitung kebutuhan tahun pertama** tanpa bertanya lewat WA.

**Biaya Daftar Ulang (sekali bayar, wajib lunas)**
| Komponen | SMPIT | SMAIT | Salaf |
|---|---|---|---|
| Uang Gedung | 2.000.000 | 2.100.000 | 1.500.000 |
| Seragam | 1.160.000 ⚠️ | 1.330.000 | 430.000 |
| Almari & Rak Sepatu | 450.000 | 450.000 | 450.000 |
| Kasur | 300.000 | 300.000 | 300.000 |
| LKS 1 Tahun | 220.000 | 320.000 | 220.000 |
| Kitab Diniyah (1 th) | 110.000 | 110.000 | 110.000 |
| Buku Khot | 25.000 | – | – |
| Mosba & OSIS | 150.000 | 160.000 | 50.000 |
| Kesehatan | 80.000 | 80.000 | 80.000 |
| Rapor Diniyah | 50.000 | 50.000 | 50.000 |
| Kartu Santri | 35.000 | 35.000 | 35.000 |
| **Total** | **4.600.000** ⚠️ | **4.935.000** | **3.225.000** |
| Alumni internal | – | 2.000.000 | – |

**Rancangan kartu ringkas per unit (lebih mudah dipahami di HP daripada tabel 4 kolom):**
```
┌─ SMAIT Tebuireng 4 ─────────────────────┐
│ Pendaftaran            Rp   180.000     │
│ Daftar ulang (sekali)  Rp 4.935.000     │
│ Syahriyah / bulan      Rp   900.000     │
│   (asrama, makan 3x, pendidikan)        │
│ ─────────────────────────────────────── │
│ Estimasi tahun pertama Rp15.915.000     │
│ [Lihat rincian ▾]   [Daftar SMAIT →]    │
└─────────────────────────────────────────┘
```
Estimasi tahun pertama (asumsi syahriyah 12 bulan): **SMPIT Rp 15.580.000 · SMAIT Rp 15.915.000 · Salaf Rp 14.205.000**.

Wajib dicantumkan dengan jelas (bukan huruf kecil yang tersembunyi): daftar ulang belum termasuk SPP · SPP mulai dibayar setelah santri aktif · biaya tidak dikembalikan jika mengundurkan diri · daftar ulang tidak bisa dicicil.

> [!NOTE]
> **Yang perlu dikonfirmasi:** (1) total SMPIT, (2) apakah syahriyah Rp 900.000 berlaku sama untuk ketiga unit, berapa bulan per tahun, dan apa saja yang termasuk di dalamnya, (3) apakah LKS Rp 220.000 untuk Salaf memang berlaku walaupun Salaf tanpa sekolah formal, (4) apakah tarif alumni hanya berlaku untuk SMAIT.

---

## 6. Pembaruan Konsep Homepage (berdasarkan data asli)

**Navigasi — menu Jenjang:** `SMPIT` · `SMAIT` · `Salaf`. **Madrasah Diniyah** bukan pilihan pendaftaran (diikuti semua santri), jadi tempatkan di menu *Kepesantrenan* dan tampilkan sebagai nilai tambah di setiap unit.

**Hero (versi data asli):**
- Badge: `🟢 PSB 2027/2028 · Gelombang I: 4–30 Januari 2027`
- H1: **"Cabang ke-4 Pesantren Tebuireng di Bumi Lancang Kuning."**
- Sub: *"SMPIT, SMAIT, dan Salaf dengan Madrasah Diniyah, sorogan kitab, dan tahfidz — dalam asuhan tradisi Tebuireng Jombang."*
- CTA: `Daftar Gelombang I` · `Lihat Biaya Lengkap`

**Trust bar (fakta dari brosur):**
`Diresmikan 2014 oleh KH. Salahuddin Wahid (Gus Sholah)` · `Izin Kemenag sejak 2015` · `SMPIT & SMAIT Terakreditasi` · `Silaturahmi tahunan ke Tebuireng Jombang` · `Makan 3× sehari`

> [!TIP]
> **Peresmian oleh Gus Sholah adalah aset kepercayaan terbesar Anda.** Tampilkan fotonya (jika ada) di section Profil/Sejarah. Ini membedakan Anda dari sekolah Islam terpadu lain di INHU. Status akreditasi (B) dan nomor NPSN cukup ditampilkan jujur di halaman Legalitas; tidak perlu disorot di hero.

**Section "Sehari di Pesantren":** sudah ada datanya di brosur (04.00 Tahajud → 22.00 istirahat). Ringkas menjadi ±8 titik utama di HP dengan tombol *"Lihat jadwal lengkap"*. Tambahkan juga tab **Mingguan** (Ta'dib, Sholawatan, ziarah makam masyayikh, Ro'an) dan **Tahunan** (Wisuda Al-Qur'an, Akhirussanah, Hari Santri).

**Branding:** Brosur sudah menggunakan hijau + kuning, sejalan dengan palet zamrud + emas di konsep awal. Untuk web, gunakan versi yang lebih tenang (hijau lebih gelap, kuning menjadi emas kunyit) agar terlihat premium, tetapi tetap dikenali sebagai identitas yang sama dengan materi cetak. Kampanye **"Ayo Mondok"** bisa dipakai sebagai tagline di section CTA penutup.

---

## 7. Roadmap Bertahap

```mermaid
flowchart LR
    A["Fase 0: 8 Des - 3 Jan<br/>Perbaikan cepat sistem lama"] --> B["Fase 1: Jan - Mar<br/>Website baru + PPDB v2"]
    B --> C["Gelombang II: 3 Apr<br/>Rilis PPDB v2"]
    C --> D["Fase 2: Jun dst.<br/>Payment gateway, WA API, integrasi Dapodik"]
```

**Fase 0 — sebelum 4 Januari (wajib, effort kecil):**
1. Perbaiki link wa.me + pastikan **satu nomor WA resmi**.
2. Hapus nilai default tanggal lahir di formulir & Cek Status.
3. Sembunyikan field Kamar, Kuota Kamar, Biaya, Status Sekolah dari pendaftar (isi default/otomatis dari sisi server).
4. Perbarui halaman Syarat ke 2027/2028 dan samakan info offline, urutan bayar, serta kontak dengan brosur.
5. Ubah NIK/KK/NISN menjadi `type="text" inputmode="numeric"`.
6. Perbaiki salah ketik.
7. Ralat jadwal daftar ulang Gel. I & II serta total SMPIT di brosur digital.
8. Pasang Google Analytics/Meta Pixel untuk mendapat data dasar (*baseline*) Gelombang I sebagai pembanding.

**Fase 1 — Januari–Maret:** website utama baru (konsep awal + data asli) dan PPDB v2 (§3–§4), diuji coba oleh 5–10 wali santri sungguhan sebelum rilis 3 April.

**Fase 2 — setelah PPDB 2027 selesai:** payment gateway, WhatsApp Business API, ekspor Dapodik/EMIS, dan modul daftar ulang yang terhubung ke sistem keuangan syahriyah.
