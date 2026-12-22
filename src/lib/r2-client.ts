/**
 * Helper sisi klien untuk menghapus objek Cloudflare R2 yang tidak jadi dipakai
 * (upload batal, form di-reset, atau penyimpanan gagal). Endpoint server
 * memvalidasi key hanya berada di folder upload admin yang sah.
 */
export async function deletePendingR2Object(key: string): Promise<boolean> {
  const trimmed = key.trim();
  if (!trimmed) return false;

  try {
    const res = await fetch("/api/admin/media/delete", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ key: trimmed }),
      keepalive: true,
    });
    return res.ok;
  } catch {
    return false;
  }
}

export function deletePendingR2Objects(keys: Iterable<string>): void {
  for (const key of keys) {
    void deletePendingR2Object(key);
  }
}
