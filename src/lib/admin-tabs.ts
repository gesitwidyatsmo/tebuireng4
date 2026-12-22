import type { AdminRole } from "@/db/schema";
import { hasPermission, type AdminPermission } from "@/lib/auth/roles";

export type AdminTabId =
  | "overview"
  | "hero"
  | "psb"
  | "fees"
  | "kabar"
  | "gallery"
  | "contacts"
  | "units"
  | "schedule"
  | "users";

export const TAB_QUERY_PARAM = "tab";

export const ADMIN_TAB_PERMISSIONS: Record<
  AdminTabId,
  AdminPermission | undefined
> = {
  overview: undefined,
  hero: "site:hero",
  psb: "psb:schedule",
  fees: "psb:fees",
  kabar: "kabar:manage",
  gallery: "gallery:manage",
  contacts: "contacts:edit",
  units: "units:edit",
  schedule: "schedule:manage",
  users: "users:manage",
};

export function isAdminTabId(value: unknown): value is AdminTabId {
  return typeof value === "string" && value in ADMIN_TAB_PERMISSIONS;
}

/**
 * Resolve a `?tab=` query value to a tab the given role may open.
 * Unknown or unauthorized tabs fall back to "overview".
 */
export function resolveAdminTab(
  raw: string | string[] | null | undefined,
  role: AdminRole,
): AdminTabId {
  const value = Array.isArray(raw) ? raw[0] : raw;
  if (!isAdminTabId(value)) return "overview";

  const permission = ADMIN_TAB_PERMISSIONS[value];
  if (permission && !hasPermission(role, permission)) return "overview";

  return value;
}
