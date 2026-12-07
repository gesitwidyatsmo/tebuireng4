import { OFFICIAL_WHATSAPP, WA_TEMPLATES } from "@/data/contacts";
import { PSB_FORM_URL, PSB_PORTAL_URL, PSB_STATUS_URL } from "@/data/ppdb";

/** Membuat URL WhatsApp https://wa.me/... dengan pesan ter-encode. */
export function waLink(
  message: string = WA_TEMPLATES.default,
  waNumber: string = OFFICIAL_WHATSAPP.waNumber,
): string {
  const params = new URLSearchParams({ text: message });
  return `https://wa.me/${waNumber}?${params.toString()}`;
}

/** Membuat URL WhatsApp dengan pesan otomatis sesuai nama jenjang. */
export function waUnitLink(unitLabel: string): string {
  return waLink(WA_TEMPLATES.byUnit(unitLabel));
}

/** Mengembalikan URL formulir PSB eksternal dengan parameter UTM standar. */
export function psbFormUrl(medium = "cta"): string {
  const url = new URL(PSB_FORM_URL);
  url.searchParams.set("utm_source", "website");
  url.searchParams.set("utm_medium", medium);
  return url.toString();
}

export function psbStatusUrl(): string {
  return PSB_STATUS_URL;
}

export function psbPortalUrl(): string {
  return PSB_PORTAL_URL;
}
