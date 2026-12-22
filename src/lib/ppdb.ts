import { ACADEMIC_YEAR, GELOMBANG_LIST, type Gelombang } from "@/data/ppdb";

export type PpdbStatusKind = "akan-dibuka" | "dibuka" | "ditutup";

export interface PpdbStatus {
  status: PpdbStatusKind;
  gelombang: Gelombang;
  sisaHari: number;
  label: string;
}

const fullDateFormatter = new Intl.DateTimeFormat("id-ID", {
  day: "numeric",
  month: "long",
  year: "numeric",
  timeZone: "Asia/Jakarta",
});

const shortDateFormatter = new Intl.DateTimeFormat("id-ID", {
  day: "numeric",
  month: "short",
  year: "numeric",
  timeZone: "Asia/Jakarta",
});

const jakartaIsoFormatter = new Intl.DateTimeFormat("en-CA", {
  timeZone: "Asia/Jakarta",
  year: "numeric",
  month: "2-digit",
  day: "2-digit",
});

function parseIsoDateToUtcMs(isoDate: string): number {
  const [year, month, day] = isoDate.split("-").map(Number);
  return Date.UTC(year, month - 1, day);
}

function diffDays(fromIso: string, toIso: string): number {
  const msPerDay = 86_400_000;
  return Math.round(
    (parseIsoDateToUtcMs(toIso) - parseIsoDateToUtcMs(fromIso)) / msPerDay,
  );
}

/** Mengambil tanggal YYYY-MM-DD saat ini pada zona waktu Asia/Jakarta. */
export function getJakartaDateString(now: Date = new Date()): string {
  return jakartaIsoFormatter.format(now);
}

/** Memformat tanggal ISO (YYYY-MM-DD) ke format Indonesia, mis. "4 Januari 2027". */
export function formatTanggalID(
  isoDate: string,
  style: "long" | "short" = "long",
): string {
  const date = new Date(parseIsoDateToUtcMs(isoDate));
  return style === "short"
    ? shortDateFormatter.format(date)
    : fullDateFormatter.format(date);
}

/** Memformat rentang dua tanggal ISO ke format ringkas bahasa Indonesia. */
export function formatRentangTanggalID(
  startIso: string,
  endIso: string,
): string {
  const [startYear, startMonth, startDay] = startIso.split("-");
  const [endYear, endMonth] = endIso.split("-");

  if (startYear === endYear && startMonth === endMonth) {
    return `${Number(startDay)}–${formatTanggalID(endIso)}`;
  }

  if (startYear === endYear) {
    const startPart = new Intl.DateTimeFormat("id-ID", {
      day: "numeric",
      month: "long",
      timeZone: "Asia/Jakarta",
    }).format(new Date(parseIsoDateToUtcMs(startIso)));
    return `${startPart}–${formatTanggalID(endIso)}`;
  }

  return `${formatTanggalID(startIso)}–${formatTanggalID(endIso)}`;
}

/** Menghitung status gelombang PSB aktif/berikutnya berdasarkan tanggal Asia/Jakarta. */
export function getStatusGelombang(
  now: Date = new Date(),
  waves: Gelombang[] = GELOMBANG_LIST,
  academicYear: string = ACADEMIC_YEAR,
): PpdbStatus {
  const todayIso = getJakartaDateString(now);

  for (const gelombang of waves) {
    if (todayIso < gelombang.daftarMulai) {
      const sisaHari = diffDays(todayIso, gelombang.daftarMulai);
      return {
        status: "akan-dibuka",
        gelombang,
        sisaHari,
        label: `${gelombang.nama} dibuka ${formatTanggalID(gelombang.daftarMulai, "short")}`,
      };
    }

    if (todayIso <= gelombang.daftarSelesai) {
      const sisaHari = diffDays(todayIso, gelombang.daftarSelesai);
      const sisaText =
        sisaHari === 0 ? "hari terakhir" : `sisa ${sisaHari} hari`;
      return {
        status: "dibuka",
        gelombang,
        sisaHari,
        label: `${gelombang.nama} dibuka · ${sisaText}`,
      };
    }
  }

  const lastWave = waves[waves.length - 1] ?? GELOMBANG_LIST[0];
  return {
    status: "ditutup",
    gelombang: lastWave,
    sisaHari: 0,
    label: `PSB ${academicYear} ditutup`,
  };
}
