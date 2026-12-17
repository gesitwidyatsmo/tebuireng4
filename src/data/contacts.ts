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
 * Nomor WhatsApp utama website (Ustadz Alif Muharom — Ketua Panitia PSB)
 * sesuai konfirmasi klien dan docs/02-content-data.md §6.
 */
export const OFFICIAL_WHATSAPP: ContactPerson = {
  name: "Ustadz Alif Muharom",
  role: "Ketua Panitia PSB",
  phoneDisplay: "0852-6439-3799",
  waNumber: "6285264393799",
  isOfficialWebsiteWa: true,
};

/**
 * Daftar panitia PSB terverifikasi dari brosur 2027/2028 dan konfirmasi klien.
 * Catatan: nomor bertanda ❌ di docs/02-content-data.md §6 tetap tidak ditampilkan.
 */
export const COMMITTEE_CONTACTS: ContactPerson[] = [
  OFFICIAL_WHATSAPP,
  {
    name: "Ikhsan Arif Maulana",
    role: "Bag. Pendaftaran",
    phoneDisplay: "0895-3088-9106",
    waNumber: "6289530889106",
  },
  {
    name: "Ustadzah Dhiyah Maharani",
    role: "Bag. Pendaftaran & Konfirmasi Pembayaran",
    phoneDisplay: "0851-7305-8418",
    waNumber: "6285173058418",
  },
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
