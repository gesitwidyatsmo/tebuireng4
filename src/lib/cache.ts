import { revalidatePath, revalidateTag } from "next/cache";

export const CACHE_TAGS = {
  site: "content:site",
  units: "content:units",
  psb: "content:psb",
  fees: "content:fees",
  packing: "content:packing",
  contacts: "content:contacts",
  kabar: "content:kabar",
  gallery: "content:gallery",
  schedule: "content:schedule",
  faq: "content:faq",
  leaders: "content:leaders",
  testimonials: "content:testimonials",
} as const;

export type ContentCacheTag = (typeof CACHE_TAGS)[keyof typeof CACHE_TAGS];

export function invalidateContent(
  tags: ContentCacheTag[],
  paths: string[] = ["/"],
): void {
  for (const tag of tags) {
    revalidateTag(tag, { expire: 0 });
  }
  for (const path of paths) {
    revalidatePath(path);
  }
}
