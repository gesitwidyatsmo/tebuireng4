export interface ContactPerson {
  name: string;
  role: string;
  /** Format tampilan lokal Indonesia, misalnya 0851-7305-8418. */
  phoneDisplay: string;
  /** Format internasional tanpa tanda + untuk wa.me, misalnya 6285173058418. */
  waNumber: string;
  isOfficialWebsiteWa?: boolean;
}

/**
 * Nomor WhatsApp utama website (sementara menggunakan nomor Ustadzah Dhiyah Maharani
 * sesuai docs/02-content-data.md §6 sampai 1 nomor resmi tunggal ditetapkan klien).
 */
export const OFFICIAL_WHATSAPP: ContactPerson = {
  name: "Ustadzah Dhiyah Maharani",
  role: "Bag. Pendaftaran & Konfirmasi Pembayaran",
  phoneDisplay: "0851-7305-8418",
  waNumber: "6285173058418",
  isOfficialWebsiteWa: true,
};

/**
 * Daftar panitia PSB terverifikasi dari brosur 2027/2028.
 * Catatan: nomor yang masih bertanda ⚠️/❌ di docs/02-content-data.md §6
 * tidak dimasukkan ke daftar publik sebelum dikonfirmasi klien.
 */
export const COMMITTEE_CONTACTS: ContactPerson[] = [
  {
    name: "Ustadz Alif Muharom",
    role: "Ketua Panitia PSB",
    phoneDisplay: "0852-6439-3799",
    waNumber: "6285264393799",
  },
  OFFICIAL_WHATSAPP,
  {
    name: "Ustadzah Naafi Nur Wasih",
    role: "Bag. Pendaftaran",
    phoneDisplay: "0812-5346-5857",
    waNumber: "6281253465857",
  },
];

export const WA_TEMPLATES = {
  default:
    "Assalamu'alaikum, saya ingin bertanya tentang PSB Tebuireng 4 Al-Ishlah untuk jenjang ___.",
  byUnit: (unitLabel: string) =>
    `Assalamu'alaikum, saya ingin bertanya tentang PSB Tebuireng 4 Al-Ishlah untuk jenjang ${unitLabel}.`,
  transferStudent:
    "Assalamu'alaikum, saya ingin berkonsultasi mengenai pendaftaran santri pindahan di Tebuireng 4 Al-Ishlah.",
} as const;
