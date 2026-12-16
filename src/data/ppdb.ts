export interface Gelombang {
  id: "gelombang-1" | "gelombang-2";
  nama: string;
  daftarMulai: string;
  daftarSelesai: string;
  tes: string;
  pengumuman: string;
  /** null jika tanggal daftar ulang dari brosur masih memerlukan konfirmasi. */
  daftarUlang: { mulai: string; selesai: string } | null;
}

export interface RequirementItem {
  label: string;
  detail?: string;
  category: "dokumen" | "portal";
}

export interface PsbStep {
  stepNumber: number;
  title: string;
  description: string;
}

export const ACADEMIC_YEAR = "2027/2028";

export const PSB_PORTAL_URL = "https://psbtebuireng4.com/";
export const PSB_FORM_URL = "https://psbtebuireng4.com/formulir";
export const PSB_STATUS_URL = "https://psbtebuireng4.com/status";

/**
 * Jadwal PSB Tahun Ajaran 2027/2028 (format ISO Asia/Jakarta).
 * Tanggal daftar ulang mengikuti jadwal brosur PSB 2027/2028 sesuai arahan klien
 * (Gelombang I: 31 Jan–15 Feb 2027; Gelombang II: 23–31 Mei 2027).
 */
export const GELOMBANG_LIST: Gelombang[] = [
  {
    id: "gelombang-1",
    nama: "Gelombang I",
    daftarMulai: "2027-01-04",
    daftarSelesai: "2027-01-30",
    tes: "2027-01-31",
    pengumuman: "2027-02-01",
    daftarUlang: { mulai: "2027-01-31", selesai: "2027-02-15" },
  },
  {
    id: "gelombang-2",
    nama: "Gelombang II",
    daftarMulai: "2027-04-03",
    daftarSelesai: "2027-05-22",
    tes: "2027-05-23",
    pengumuman: "2027-05-24",
    daftarUlang: { mulai: "2027-05-23", selesai: "2027-05-31" },
  },
];

export const PAYMENT_INFO = {
  registrationFee: 180_000,
  bank: "Bank Syariah Indonesia (BSI)",
  accountNumber: "7266673517",
  accountHolder: "Yayasan Al Ishlah Kuala Gading",
  confirmationName: "Ustadzah Dhiyah Maharani",
  confirmationPhone: "0851-7305-8418",
  confirmationWaNumber: "6285173058418",
} as const;

export const OFFLINE_REGISTRATION = {
  days: "Sabtu & Minggu",
  hours: "08.00–12.00 WIB",
  location: "Gedung Perpustakaan PP Tebuireng 4",
  secretariat: "Kantor PSB, Jl. Perintis No. 03, Desa Kuala Gading",
  note: "Konfirmasi kedatangan terlebih dahulu melalui WhatsApp panitia sebelum datang ke lokasi.",
} as const;

export const TRANSFER_STUDENT_INFO = {
  title: "Santri Pindahan / Naik Tingkat",
  instruction:
    "Calon santri pindahan wajib datang langsung ke pondok dan menemui kepala sekolah unit terkait bersama orang tua/wali.",
} as const;

export const REQUIREMENTS: RequirementItem[] = [
  { label: "Lunas biaya pendaftaran (Rp 180.000)", category: "dokumen" },
  { label: "Fotokopi NISN (1 lembar)", category: "dokumen" },
  { label: "Fotokopi halaman identitas siswa di rapor (1 lembar)", category: "dokumen" },
  { label: "Fotokopi KTP Ayah & Ibu (masing-masing 1 lembar)", category: "dokumen" },
  { label: "Fotokopi Akta Kelahiran (1 lembar)", category: "dokumen" },
  { label: "Fotokopi legalisir Ijazah (1 lembar)", category: "dokumen" },
  { label: "Fotokopi Kartu Keluarga / KK (1 lembar)", category: "dokumen" },
  { label: "Fotokopi KIP (jika ada, 1 lembar)", category: "dokumen" },
  { label: "Fotokopi KIS (jika ada, 1 lembar)", category: "dokumen" },
  { label: "Email aktif & nomor HP aktif", category: "portal" },
  {
    label: "Pas foto resmi terbaru (maks. 300 KB)",
    detail: "Calon santri putri wajib mengenakan jilbab",
    category: "portal",
  },
  { label: "Surat pernyataan santri & wali", category: "portal" },
];

export const PSB_STEPS: PsbStep[] = [
  {
    stepNumber: 1,
    title: "Isi Formulir Online",
    description:
      "Buka portal pendaftaran resmi psbtebuireng4.com/formulir, pilih jenjang (SMPIT, SMAIT, atau Salaf), dan lengkapi data calon santri.",
  },
  {
    stepNumber: 2,
    title: "Bayar & Konfirmasi Pendaftaran",
    description:
      "Transfer biaya pendaftaran Rp 180.000 ke BSI 7266673517 a.n. Yayasan Al Ishlah Kuala Gading, lalu konfirmasi ke 0851-7305-8418.",
  },
  {
    stepNumber: 3,
    title: "Ikuti Tes Masuk",
    description:
      "Hadir sesuai jadwal tes masuk gelombang yang dipilih (31 Januari 2027 untuk Gelombang I atau 23 Mei 2027 untuk Gelombang II).",
  },
  {
    stepNumber: 4,
    title: "Pengumuman & Daftar Ulang",
    description:
      "Cek hasil kelulusan sesuai jadwal pengumuman dan selesaikan pelunasan daftar ulang serta penyerahan berkas persyaratan.",
  },
];
