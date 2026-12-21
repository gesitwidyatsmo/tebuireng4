export type GenderTrack = "putra" | "putri";

export interface PackingItem {
  item: string;
  quantity?: string;
  note: string;
}

export interface PackingGuide {
  id: GenderTrack;
  label: string;
  shortLabel: string;
  summary: string;
  requiredItems: PackingItem[];
  prohibitedItems: string[];
}

/**
 * Daftar perlengkapan masuk pesantren & barang yang dilarang untuk santri Putra & Putri.
 * Sumber resmi: Panitia PSB Pondok Pesantren Tebuireng 4 Al-Ishlah Tahun Pelajaran 2027/2028.
 */
export const PACKING_GUIDES: PackingGuide[] = [
  {
    id: "putra",
    label: "Santri Putra",
    shortLabel: "Putra",
    summary:
      "Daftar peralatan pribadi, ibadah, sekolah, asrama, dan atribut Pramuka bagi calon santri putra beserta barang yang tidak diperbolehkan dibawa.",
    requiredItems: [
      { item: "Sarung", quantity: "6", note: "Warna bebas" },
      { item: "Peci", quantity: "1", note: "Hitam" },
      { item: "Sajadah", quantity: "1", note: "Bebas" },
      { item: "Al-Qur'an / Iqro'", quantity: "1", note: "Bebas" },
      {
        item: "Baju Muslim",
        quantity: "6",
        note: "Lengan panjang, warna bebas",
      },
      { item: "Baju Kemeja Putih", quantity: "2", note: "Lengan panjang" },
      { item: "Baju Muslim Putih", quantity: "3", note: "Lengan panjang" },
      { item: "Celana Panjang", quantity: "2", note: "Hitam" },
      { item: "Celana Trening Panjang", quantity: "2", note: "Warna bebas" },
      {
        item: "Kaos / Baju Lengan Pendek untuk Tidur",
        quantity: "Bebas",
        note: "Warna bebas dan tidak bergambar yang tidak sopan",
      },
      { item: "Handuk", quantity: "1", note: "Bebas" },
      { item: "Peralatan Mandi", note: "Bebas" },
      { item: "Piring dan Gelas", quantity: "1", note: "Bebas" },
      { item: "Buku Tulis", quantity: "2 Kodi", note: "Bebas" },
      { item: "Gantungan Baju", quantity: "1 Lusin", note: "Bebas" },
      { item: "Sepatu", quantity: "1 Pasang", note: "Warna hitam" },
      { item: "Sendal", quantity: "1 Pasang", note: "Bebas" },
      {
        item: "Kaos Kaki",
        quantity: "2 Pasang",
        note: "2 pasang hitam / coklat",
      },
      { item: "Bantal", quantity: "1", note: "Bebas" },
      { item: "Selimut", quantity: "1", note: "Bebas" },
      { item: "Ikat Pinggang", quantity: "1", note: "Warna hitam" },
      {
        item: "Atribut Pramuka",
        note: "Kacu (dasi), ring, peluit + tali kur merah, dan buku SKU",
      },
    ],
    prohibitedItems: [
      "Celana pensil",
      "Celana pendek di atas lutut",
      "Aksesoris kecuali jam tangan",
      "Baju atau kaos bergambar yang tidak sopan",
      "Peci topi",
      "Guling dan boneka",
      "Alat elektronik (setrika, HP, MP3, pemanas air, dll.)",
      "Gelang / kalung kesehatan",
      "Sarung bertulisan Arab",
    ],
  },
  {
    id: "putri",
    label: "Santri Putri",
    shortLabel: "Putri",
    summary:
      "Daftar perlengkapan ibadah, busana syar'i, sekolah, asrama, dan atribut Pramuka bagi calon santri putri beserta barang yang tidak diperbolehkan dibawa.",
    requiredItems: [
      { item: "Mukena Terusan", quantity: "2", note: "Warna putih" },
      { item: "Sajadah Ukuran Sedang", quantity: "2", note: "Bebas" },
      { item: "Al-Qur'an atau Iqro'", quantity: "1", note: "Bebas" },
      { item: "Baju Tunik Warna Putih", quantity: "2", note: "Lengan panjang" },
      { item: "Baju Gamis", quantity: "7", note: "Warna bebas dan sopan" },
      {
        item: "Baju Kaos Panjang",
        quantity: "5",
        note: "Warna bebas, tidak bergambar yang tidak sopan, serta tidak ketat",
      },
      { item: "Rok Panjang Hitam", quantity: "2", note: "Plisket / A-Line" },
      {
        item: "Rok Panjang Warna Bebas",
        quantity: "2",
        note: "Plisket / A-Line",
      },
      {
        item: "Celana Panjang (untuk Gamis)",
        quantity: "7",
        note: "Warna bebas dan longgar",
      },
      {
        item: "Celana Trening Panjang",
        quantity: "2",
        note: "Warna bebas dan tidak ketat",
      },
      {
        item: "Kerudung Segi Empat Seragam",
        quantity: "6",
        note: "2 hitam, 2 putih, 2 coklat (ukuran min. 115 × 115 cm dan tidak menerawang)",
      },
      {
        item: "Kerudung Harian",
        quantity: "Bebas",
        note: "Warna bebas: segi empat min. 115 × 115 cm tidak menerawang, atau langsungan (instan) panjang min. di bawah pusar",
      },
      { item: "Handuk Ukuran Sedang", quantity: "2", note: "Bebas" },
      { item: "Peralatan Mandi", note: "Bebas" },
      { item: "Piring, Sendok, dan Gelas", quantity: "1", note: "Bebas" },
      { item: "Buku Tulis", quantity: "1 Kodi", note: "Bebas" },
      { item: "Gantungan Baju", quantity: "1 Lusin", note: "Bebas" },
      { item: "Sepatu", quantity: "1 Pasang", note: "Warna hitam" },
      { item: "Sendal", quantity: "1 Pasang", note: "Bebas" },
      {
        item: "Kaos Kaki Panjang",
        quantity: "4 Pasang",
        note: "1 pasang hitam, 1 pasang putih, 1 pasang Pramuka, 1 pasang cream (stoking)",
      },
      { item: "Bantal", quantity: "1", note: "Bebas" },
      { item: "Selimut", quantity: "1", note: "Bebas" },
      { item: "Daleman Jilbab", quantity: "3", note: "Bebas" },
      {
        item: "Atribut Pramuka",
        note: "Kacu (dasi), ring, peluit + tali kur merah, dan buku SKU",
      },
    ],
    prohibitedItems: [
      "Jilbab tipis menerawang",
      "Baju pendek (kaos lengan pendek)",
      "Rok span, rok tutu, dan rok payung",
      "Guling dan boneka",
      "Jilbab langsungan pendek di atas dada",
      "Minyak wangi yang beralkohol",
      "Baju potongan di atas pantat / press body",
      "Aksesoris kecuali jam tangan dan anting-anting",
      "Gelang / kalung emas, perak, maupun kesehatan",
      "Ikat rambut yang besar (cepol / ubur-ubur)",
      "Baju kemeja",
      "Alat elektronik (setrika, HP, MP3, pemanas air, dll.)",
      "Baju berbahan rayon, rajut, dan ber-rompi (baju kodok)",
    ],
  },
];
