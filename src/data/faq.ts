export interface FaqItem {
  question: string;
  answer: string;
  /** 'umum' tampil di Beranda & /psb, 'psb' khusus halaman /psb. */
  scope: "umum" | "psb";
}

export const FAQ_ITEMS: FaqItem[] = [
  {
    question: "Apa saja jenjang pendidikan yang dibuka di Tebuireng 4 Al-Ishlah?",
    answer:
      "Tersedia tiga pilihan pendaftaran: SMPIT (setara SLTP), SMAIT (setara SLTA), dan Salaf (mondok tanpa sekolah formal dengan fokus kitab kuning). Seluruh santri di ketiga jenjang tersebut wajib mengikuti Madrasah Diniyah setiap sore.",
    scope: "umum",
  },
  {
    question: "Apakah Madrasah Diniyah dipilih saat mendaftar?",
    answer:
      "Tidak. Madrasah Diniyah adalah program pendidikan agama wajib bagi seluruh santri SMPIT, SMAIT, maupun Salaf, mencakup materi Syari'ah, Aqidah, Akhlak, Bahasa Arab, dan Nahwu-Shorof.",
    scope: "umum",
  },
  {
    question: "Bagaimana keseharian santri dan pembinaan ibadah di asrama?",
    answer:
      "Aktivitas santri dimulai pukul 04.00 dengan sholat tahajud dan subuh berjamaah, dilanjutkan fasholatan Al-Qur'an, sholat dhuha, KBM sekolah formal, Madrasah Diniyah sore, sorogan Al-Qur'an, serta bandongan/syawir dan mutholaah malam hingga pukul 22.00.",
    scope: "umum",
  },
  {
    question: "Apa saja fasilitas yang tersedia untuk menunjang kegiatan santri?",
    answer:
      "Pondok menyediakan asrama santri, masjid, ruang kelas formal dan diniyah, laboratorium, perpustakaan, lapangan olahraga, serta konsumsi makan 3 kali sehari.",
    scope: "umum",
  },
  {
    question: "Apakah santri boleh membawa HP, dan perlengkapan apa yang wajib dibawa?",
    answer:
      "Santri dilarang membawa HP dan alat elektronik lainnya (seperti setrika, MP3, dan pemanas air). Perlengkapan yang wajib dibawa meliputi pakaian ibadah dan harian sesuai ketentuan Putra/Putri (misalnya sarung dan peci hitam untuk putra; mukena putih terusan, gamis, dan jilbab tidak menerawang min. 115 × 115 cm untuk putri), perlengkapan mandi, alat makan, buku tulis, serta atribut Pramuka. Daftar lengkap 22 item Putra, 24 item Putri, dan barang terlarang tersedia di bagian Perlengkapan Masuk Pondok pada halaman Biaya & PSB.",
    scope: "umum",
  },
  {
    question: "Bagaimana cara mendaftar PSB 2027/2028 secara online?",
    answer:
      "Ayah/Bunda dapat mengisi formulir melalui portal resmi psbtebuireng4.com/formulir, kemudian mentransfer biaya pendaftaran Rp 180.000 ke rekening BSI 7266673517 a.n. Yayasan Al Ishlah Kuala Gading dan mengirim bukti transfer ke WhatsApp 0851-7305-8418 (Ustadzah Dhiyah Maharani).",
    scope: "psb",
  },
  {
    question: "Kapan jadwal pendaftaran Gelombang I dan Gelombang II?",
    answer:
      "Gelombang I dibuka 4–30 Januari 2027 (tes masuk 31 Januari 2027, pengumuman 1 Februari 2027, daftar ulang 31 Januari–15 Februari 2027). Gelombang II dibuka 3 April–22 Mei 2027 (tes masuk 23 Mei 2027, pengumuman 24 Mei 2027, daftar ulang 23–31 Mei 2027).",
    scope: "umum",
  },
  {
    question: "Apakah pendaftaran bisa dilakukan secara langsung (offline)?",
    answer:
      "Bisa. Layanan pendaftaran offline dibuka setiap hari Sabtu & Minggu pukul 08.00–12.00 WIB di Gedung Perpustakaan PP Tebuireng 4. Mohon konfirmasi kedatangan terlebih dahulu melalui WhatsApp panitia.",
    scope: "psb",
  },
  {
    question: "Apakah biaya daftar ulang bisa diangsur atau dikembalikan jika batal?",
    answer:
      "Sesuai ketentuan brosur resmi, pembayaran daftar ulang harus dilunasi sekaligus (tidak dapat diangsur) dan biaya yang sudah dibayarkan tidak dapat dikembalikan apabila calon santri mengundurkan diri.",
    scope: "psb",
  },
  {
    question: "Apakah biaya daftar ulang sudah termasuk syahriyah (SPP) bulanan?",
    answer:
      "Belum. Biaya daftar ulang mencakup uang gedung, perlengkapan asrama (almari, rak sepatu, kasur), seragam, buku/kitab, kesehatan, dan kartu santri. Syahriyah Rp 900.000/bulan mulai dibayarkan setelah santri aktif.",
    scope: "umum",
  },
  {
    question: "Bagaimana ketentuan untuk calon santri pindahan?",
    answer:
      "Calon santri pindahan wajib datang langsung ke pondok bersama orang tua/wali untuk menemui kepala sekolah unit yang dituju (SMPIT/SMAIT) sebelum proses pendaftaran dilanjutkan.",
    scope: "psb",
  },
];
