# Brief Perbaikan Cepat Sistem PSB — Sebelum Gelombang I (4 Jan 2027)
**Untuk:** Pengelola psbtebuireng4.com · **Dari:** Tim Website Tebuireng 4 Al-Ishlah · **Tenggat:** 31 Desember 2026

Website utama baru akan mengarahkan orang tua ke `psbtebuireng4.com/formulir`. Agar pendaftar tidak berhenti di tengah jalan, mohon perbaikan berikut. Semuanya perubahan kecil dan **tidak mengubah struktur database**.

## A. Wajib (prioritas tinggi)
| # | Masalah | Perbaikan |
|---|---|---|
| 1 | Link WA `https://wa.me/0895-3088-9106` tidak valid | `https://wa.me/6285264393799?text=Assalamu%27alaikum%2C%20saya%20ingin%20bertanya%20tentang%20PSB` (format 62, tanpa strip — WA utama Ustadz Alif Muharom, atau ke `6289530889106` jika tetap ke Ikhsan) |
| 2 | `tanggal_lahir` di /formulir dan /status memiliki `value="2014-12-07"` | Hapus atribut `value` (biarkan kosong) |
| 3 | Pendaftar memilih **Kamar**, **Kuota Kamar**, **Biaya Pendaftaran**, **Status di Sekolah** | Sembunyikan dari formulir publik; isi otomatis di server (biaya berdasarkan unit, kamar diisi admin setelah daftar ulang) |
| 4 | Halaman /syarat masih "Tahun Ajaran 2024 - 2025", nomor 082321540000, "Gedung Pendidikan VI" | Perbarui ke 2027/2028 dan samakan dengan brosur (lihat bagian C) |
| 5 | Beranda: "tidak menerima pendaftaran melalui kantor sekretariat" | Sesuaikan dengan brosur: offline Sabtu–Minggu 08.00–12.00, Gedung Perpustakaan |

## B. Sangat disarankan
| # | Masalah | Perbaikan |
|---|---|---|
| 6 | NIK, No. KK, NISN memakai `type="number"` (maxlength/pattern tidak berfungsi, angka 0 di depan bisa hilang) | `<input type="text" inputmode="numeric" pattern="\d{16}" maxlength="16">` (NISN: `\d{10}`) |
| 7 | Pesan NISN "minimal 10 maksimal 12 digit" vs `pattern="^\d{11}$"` | Samakan: NISN = 10 digit. Opsional untuk unit Salaf |
| 8 | Unggah foto dibatasi 300 KB | Naikkan batas di server (misal 5 MB) lalu kompres otomatis, atau kompres di browser sebelum diunggah |
| 9 | Instruksi Cek Status "format HHBBTTTT contoh 23002010" membingungkan | Tulis jelas: "Nomor pendaftaran (lihat bukti/WA)" dan "Tanggal lahir santri" |
| 10 | Salah ketik: aploud, Janis kelamin, telfon, prosedure, Handpone, sektretariat | Koreksi |
| 11 | Server website lama berjalan di **PHP 5.6** (tidak lagi mendapat pembaruan keamanan sejak 2018) | Jika PSB berada di server yang sama/serupa, rencanakan upgrade ke PHP 8.x |

## C. Data yang harus seragam (sumber: brosur 2027/2028, menunggu konfirmasi panitia)
- **Gelombang I:** daftar 4–30 Jan 2027 · tes 31 Jan · pengumuman 1 Feb · daftar ulang *(tanggal dikoreksi panitia)*
- **Gelombang II:** daftar 3 Apr–22 Mei 2027 · tes 23 Mei · pengumuman 24 Mei · daftar ulang *(tanggal dikoreksi panitia)*
- **Biaya pendaftaran:** Rp 180.000 · BSI 7266673517 a.n. Yayasan Al Ishlah Kuala Gading
- **Urutan proses resmi:** *(panitia pilih salah satu dan berlakukan di semua kanal)* isi formulir → bayar → unggah bukti di Cek Status
- **Nomor WA utama PSB:** 0852-6439-3799 (Ustadz Alif Muharom — `https://wa.me/6285264393799`), dan nomor Ikhsan Arif Maulana yang valid adalah `0895-3088-9106`

## D. Koordinasi dengan website baru
1. Mohon pastikan URL `https://psbtebuireng4.com/formulir` dan `/status` **tidak berubah** selama periode PSB 2027.
2. Website akan menambahkan parameter `?utm_source=website&utm_medium=cta` di link. Mohon pastikan parameter ini tidak menyebabkan error.
3. Jika memungkinkan, pasang Google Analytics 4 (ID akan diberikan) agar jumlah pendaftar dari website bisa diukur.
4. Rancangan sistem PPDB v2 sudah tersedia untuk didiskusikan setelah PSB 2027 selesai.
