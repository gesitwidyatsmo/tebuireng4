import type { AdminRole } from "@/db/schema";

export type AdminPermission =
  | "site:hero"
  | "site:identity"
  | "units:edit"
  | "psb:schedule"
  | "psb:fees"
  | "psb:requirements"
  | "psb:packing"
  | "contacts:edit"
  | "kabar:manage"
  | "gallery:manage"
  | "schedule:manage"
  | "faq:manage"
  | "leaders:manage"
  | "testimonials:manage"
  | "media:upload"
  | "users:manage"
  | "audit:view";

export const ROLE_PERMISSIONS: Record<AdminRole, readonly AdminPermission[]> = {
  super_admin: [
    "site:hero",
    "site:identity",
    "units:edit",
    "psb:schedule",
    "psb:fees",
    "psb:requirements",
    "psb:packing",
    "contacts:edit",
    "kabar:manage",
    "gallery:manage",
    "schedule:manage",
    "faq:manage",
    "leaders:manage",
    "testimonials:manage",
    "media:upload",
    "users:manage",
    "audit:view",
  ],
  admin_psb: [
    "psb:schedule",
    "psb:fees",
    "psb:requirements",
    "psb:packing",
    "contacts:edit",
    "faq:manage",
  ],
  admin_humas: [
    "kabar:manage",
    "gallery:manage",
    "schedule:manage",
    "leaders:manage",
    "testimonials:manage",
    "media:upload",
  ],
};

export function hasPermission(
  role: AdminRole,
  permission: AdminPermission,
): boolean {
  return ROLE_PERMISSIONS[role].includes(permission);
}
