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
export function waUnitLink(
  unitLabel: string,
  waNumber: string = OFFICIAL_WHATSAPP.waNumber,
): string {
  return waLink(WA_TEMPLATES.byUnit(unitLabel), waNumber);
}

/** Mengembalikan URL formulir PSB eksternal dengan parameter UTM standar. */
export function psbFormUrl(
  medium = "cta",
  baseFormUrl: string = PSB_FORM_URL,
): string {
  const url = new URL(baseFormUrl);
  url.searchParams.set("utm_source", "website");
  url.searchParams.set("utm_medium", medium);
  return url.toString();
}

export function psbStatusUrl(baseStatusUrl: string = PSB_STATUS_URL): string {
  return baseStatusUrl;
}

export function psbPortalUrl(basePortalUrl: string = PSB_PORTAL_URL): string {
  return basePortalUrl;
}
