"use client";

import { Pencil, Plus, Trash2 } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import {
  AdminFeedback,
  AdminField,
  AdminInput,
  AdminSelect,
  AdminTextarea,
} from "@/components/admin/AdminPrimitives";
import { R2ImageUploader } from "@/components/admin/R2ImageUploader";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import type { KabarCategory } from "@/data/kabar";
import type { KabarPostRecord } from "@/lib/repositories/content";
import { deletePendingR2Object } from "@/lib/r2-client";

interface KabarEditorProps {
  initialPosts: KabarPostRecord[];
  r2Configured: boolean;
}

interface KabarFormState {
  id?: number;
  title: string;
  slug: string;
  category: KabarCategory;
  dateLabel: string;
  excerpt: string;
  contentText: string;
  imageSrc: string;
  imageWidth: number;
  imageHeight: number;
  imageAlt: string;
  imageR2Key: string;
  actionLabel: string;
  actionHref: string;
  status: "draft" | "published";
  isPinned: boolean;
}

const EMPTY_FORM: KabarFormState = {
  title: "",
  slug: "",
  category: "Berita",
  dateLabel: "",
  excerpt: "",
  contentText: "",
  imageSrc: "",
  imageWidth: 1200,
  imageHeight: 675,
  imageAlt: "",
  imageR2Key: "",
  actionLabel: "",
  actionHref: "",
  status: "published",
  isPinned: false,
};

export function KabarEditor({ initialPosts, r2Configured }: KabarEditorProps) {
  const [posts, setPosts] = useState<KabarPostRecord[]>(initialPosts);
  const [form, setForm] = useState<KabarFormState>(EMPTY_FORM);
  const [isEditing, setIsEditing] = useState(false);
  const [saving, setSaving] = useState(false);
  const [feedback, setFeedback] = useState<{
    status: "idle" | "success" | "error";
    message: string;
  }>({ status: "idle", message: "" });
  /** Key R2 tersimpan dari artikel yang sedang diedit ("" untuk artikel baru). */
  const savedR2KeyRef = useRef<string>("");
  /** Snapshot foto tersimpan artikel yang sedang diedit untuk aksi kembalikan. */
  const savedImageRef = useRef<{
    imageSrc: string;
    width: number;
    height: number;
    r2Key: string;
  }>({ imageSrc: "", width: 1200, height: 675, r2Key: "" });
  /**
   * Key R2 dari upload sesi ini yang belum pernah tersimpan.
   * Key di sini wajib dihapus saat diganti, dihapus, dibatalkan, atau simpan gagal.
   */
  const pendingR2KeysRef = useRef<Set<string>>(new Set());
  /** Sumber gambar tersimpan untuk label aksi kembalikan (aman dibaca saat render). */
  const [savedImageSrc, setSavedImageSrc] = useState("");

  useEffect(() => {
    const pendingKeys = pendingR2KeysRef.current;
    return () => {
      // Pembersihan saat komponen dilepas (mis. pindah tab tanpa menyimpan).
      for (const key of pendingKeys) {
        void deletePendingR2Object(key);
      }
      pendingKeys.clear();
    };
  }, []);

  function trackPendingKey(key?: string) {
    if (key) pendingR2KeysRef.current.add(key);
  }

  function deletePendingKey(key?: string) {
    if (key && pendingR2KeysRef.current.has(key)) {
      void deletePendingR2Object(key);
      pendingR2KeysRef.current.delete(key);
    }
  }

  function clearPendingKeys() {
    for (const key of pendingR2KeysRef.current) {
      void deletePendingR2Object(key);
    }
    pendingR2KeysRef.current.clear();
  }

  function handleImageUploaded(res: {
    src: string;
    width: number;
    height: number;
    r2Key: string;
  }) {
    // Ganti foto di sesi yang sama: hapus objek hasil upload sebelumnya yang
    // belum sempat disimpan. Foto tersimpan tidak pernah disentuh.
    deletePendingKey(form.imageR2Key);
    trackPendingKey(res.r2Key);
    setForm((prev) => ({
      ...prev,
      imageSrc: res.src,
      imageWidth: res.width,
      imageHeight: res.height,
      imageR2Key: res.r2Key,
    }));
  }

  function handleImageRemove() {
    deletePendingKey(form.imageR2Key);
    setForm((prev) => ({
      ...prev,
      imageSrc: savedImageRef.current.imageSrc,
      imageWidth: savedImageRef.current.width,
      imageHeight: savedImageRef.current.height,
      imageR2Key: savedImageRef.current.r2Key,
    }));
  }

  async function refreshList() {
    const res = await fetch("/api/admin/kabar");
    if (!res.ok) return;
    const data = (await res.json()) as {
      items: Array<{
        id: number;
        slug: string;
        title: string;
        category: KabarCategory;
        dateLabel: string;
        excerpt: string;
        contentJson: string[];
        imageJson: KabarPostRecord["image"] | null;
        actionLinkJson: KabarPostRecord["actionLink"] | null;
        status: "draft" | "published";
        isPinned: boolean;
      }>;
    };
    setPosts(
      data.items.map((row) => ({
        id: row.id,
        slug: row.slug,
        title: row.title,
        category: row.category,
        dateLabel: row.dateLabel,
        excerpt: row.excerpt,
        content: row.contentJson,
        image: row.imageJson ?? undefined,
        actionLink: row.actionLinkJson ?? undefined,
        status: row.status,
        isPinned: row.isPinned,
      })),
    );
  }

  function startEdit(post: KabarPostRecord) {
    // Bersihkan upload sesi sebelumnya yang belum tersimpan.
    clearPendingKeys();
    const savedKey = post.image?.r2Key ?? "";
    savedR2KeyRef.current = savedKey;
    savedImageRef.current = {
      imageSrc: post.image?.src ?? "",
      width: post.image?.width ?? 1200,
      height: post.image?.height ?? 675,
      r2Key: savedKey,
    };
    setSavedImageSrc(post.image?.src ?? "");
    setIsEditing(true);
    setFeedback({ status: "idle", message: "" });
    setForm({
      id: post.id,
      title: post.title,
      slug: post.slug,
      category: post.category,
      dateLabel: post.dateLabel,
      excerpt: post.excerpt,
      contentText: post.content.join("\n\n"),
      imageSrc: post.image?.src ?? "",
      imageWidth: post.image?.width ?? 1200,
      imageHeight: post.image?.height ?? 675,
      imageAlt: post.image?.alt ?? "",
      imageR2Key: savedKey,
      actionLabel: post.actionLink?.label ?? "",
      actionHref: post.actionLink?.href ?? "",
      status: post.status,
      isPinned: post.isPinned,
    });
  }

  function resetForm() {
    clearPendingKeys();
    savedR2KeyRef.current = "";
    savedImageRef.current = {
      imageSrc: "",
      width: 1200,
      height: 675,
      r2Key: "",
    };
    setSavedImageSrc("");
    setIsEditing(false);
    setForm(EMPTY_FORM);
  }

  async function handleSave() {
    setSaving(true);
    setFeedback({ status: "idle", message: "" });

    try {
      const content = form.contentText
        .split(/\n{2,}/)
        .map((p) => p.trim())
        .filter(Boolean);

      const payload = {
        title: form.title,
        slug: form.slug || undefined,
        category: form.category,
        dateLabel: form.dateLabel,
        excerpt: form.excerpt,
        content,
        image: form.imageSrc.trim()
          ? {
              src: form.imageSrc.trim(),
              width: form.imageWidth || 1200,
              height: form.imageHeight || 675,
              alt: form.imageAlt.trim() || form.title,
              r2Key: form.imageR2Key.trim() || undefined,
            }
          : null,
        actionLink:
          form.actionLabel.trim() && form.actionHref.trim()
            ? {
                label: form.actionLabel.trim(),
                href: form.actionHref.trim(),
              }
            : null,
        status: form.status,
        isPinned: form.isPinned,
      };

      const isUpdate = Boolean(form.id);
      const url = isUpdate ? `/api/admin/kabar/${form.id}` : "/api/admin/kabar";
      const res = await fetch(url, {
        method: isUpdate ? "PUT" : "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      const data = (await res.json()) as { error?: string };
      if (!res.ok) {
        throw new Error(data.error ?? "Gagal menyimpan artikel kabar.");
      }

      // Foto yang baru disimpan sah menjadi foto tersimpan; bukan yatim lagi.
      const savedKey = form.imageR2Key.trim();
      savedR2KeyRef.current = savedKey;
      savedImageRef.current = {
        imageSrc: form.imageSrc.trim(),
        width: form.imageWidth || 1200,
        height: form.imageHeight || 675,
        r2Key: savedKey,
      };
      if (savedKey) pendingR2KeysRef.current.delete(savedKey);
      await refreshList();
      resetForm();
      setFeedback({
        status: "success",
        message: isUpdate
          ? "Artikel kabar berhasil diperbarui."
          : "Artikel kabar baru berhasil ditambahkan.",
      });
    } catch (err) {
      // Simpan gagal: hapus upload sesi ini yang belum tersimpan agar tidak
      // menjadi yatim, lalu kembalikan preview ke foto tersimpan.
      const currentKey = form.imageR2Key;
      if (
        currentKey &&
        pendingR2KeysRef.current.has(currentKey) &&
        currentKey !== savedR2KeyRef.current
      ) {
        void deletePendingR2Object(currentKey);
        pendingR2KeysRef.current.delete(currentKey);
        setForm((prev) => ({
          ...prev,
          imageSrc: savedImageRef.current.imageSrc,
          imageWidth: savedImageRef.current.width,
          imageHeight: savedImageRef.current.height,
          imageR2Key: savedImageRef.current.r2Key,
        }));
      }
      setFeedback({
        status: "error",
        message: err instanceof Error ? err.message : "Terjadi kesalahan.",
      });
    } finally {
      setSaving(false);
    }
  }

  async function handleDelete(id?: number) {
    if (!id) return;
    if (!window.confirm("Hapus artikel kabar ini secara permanen?")) return;

    try {
      const res = await fetch(`/api/admin/kabar/${id}`, { method: "DELETE" });
      const data = (await res.json()) as { error?: string };
      if (!res.ok) throw new Error(data.error ?? "Gagal menghapus artikel.");
      await refreshList();
      if (form.id === id) resetForm();
      setFeedback({ status: "success", message: "Artikel berhasil dihapus." });
    } catch (err) {
      setFeedback({
        status: "error",
        message: err instanceof Error ? err.message : "Terjadi kesalahan.",
      });
    }
  }

  return (
    <div className="space-y-6">
      <Card reveal={false} hoverLift={false} className="space-y-4 p-6">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="font-heading text-xl font-bold text-ink">
            {isEditing ? "Edit Kabar / Pengumuman" : "Tambah Kabar Baru"}
          </h2>
          {isEditing && (
            <Button type="button" variant="ghost" size="sm" onClick={resetForm}>
              <Plus className="h-4 w-4" aria-hidden="true" />
              <span>Buat Artikel Baru</span>
            </Button>
          )}
        </div>

        <div className="grid gap-4 md:grid-cols-2">
          <AdminField label="Judul Kabar">
            <AdminInput
              value={form.title}
              onChange={(e) => setForm({ ...form, title: e.target.value })}
              placeholder="Contoh: Wisuda Al-Qur'an Santri 2027"
            />
          </AdminField>
          <AdminField
            label="Slug URL (opsional)"
            hint="Kosongkan agar dibuat otomatis dari judul."
          >
            <AdminInput
              value={form.slug}
              onChange={(e) => setForm({ ...form, slug: e.target.value })}
              placeholder="wisuda-alquran-santri-2027"
            />
          </AdminField>
          <AdminField label="Kategori">
            <AdminSelect
              value={form.category}
              onChange={(e) =>
                setForm({ ...form, category: e.target.value as KabarCategory })
              }
            >
              <option value="Pengumuman">Pengumuman</option>
              <option value="Berita">Berita</option>
              <option value="Prestasi">Prestasi</option>
              <option value="Agenda">Agenda</option>
            </AdminSelect>
          </AdminField>
          <AdminField label="Label Tanggal">
            <AdminInput
              value={form.dateLabel}
              onChange={(e) => setForm({ ...form, dateLabel: e.target.value })}
              placeholder="Contoh: 21 Desember 2026"
            />
          </AdminField>
          <AdminField label="Status Publikasi">
            <AdminSelect
              value={form.status}
              onChange={(e) =>
                setForm({
                  ...form,
                  status: e.target.value as "draft" | "published",
                })
              }
            >
              <option value="published">Terbit (Published)</option>
              <option value="draft">Draft (Disembunyikan)</option>
            </AdminSelect>
          </AdminField>
          <div className="flex items-end pb-1">
            <label className="flex min-h-11 w-full cursor-pointer items-center gap-2.5 rounded-[var(--radius-control)] border border-line bg-cream/60 px-3.5 text-sm font-medium text-ink transition-colors focus-within:ring-4 focus-within:ring-primary/30 focus-within:ring-offset-2 focus-within:ring-offset-surface">
              <input
                type="checkbox"
                checked={form.isPinned}
                onChange={(e) => setForm({ ...form, isPinned: e.target.checked })}
                className="h-4 w-4 accent-primary"
              />
              <span>Sematkan di urutan teratas (Beranda)</span>
            </label>
          </div>
        </div>

        <AdminField label="Ringkasan (Excerpt)">
          <AdminTextarea
            rows={2}
            value={form.excerpt}
            onChange={(e) => setForm({ ...form, excerpt: e.target.value })}
          />
        </AdminField>

        <AdminField
          label="Isi Artikel"
          hint="Pisahkan paragraf dengan satu baris kosong (Enter 2×)."
        >
          <AdminTextarea
            rows={6}
            value={form.contentText}
            onChange={(e) => setForm({ ...form, contentText: e.target.value })}
          />
        </AdminField>

        <div className="space-y-3 border-t border-line pt-4">
          <p className="text-sm font-semibold text-ink">
            Foto Sampul Kabar (Opsional)
          </p>
          <R2ImageUploader
            folder="kabar"
            r2Configured={r2Configured}
            preview={
              form.imageSrc
                ? {
                    src: form.imageSrc,
                    width: form.imageWidth,
                    height: form.imageHeight,
                    r2Key: form.imageR2Key || undefined,
                    alt: form.imageAlt,
                  }
                : null
            }
            disabled={saving}
            helperText="Unggah foto baru untuk melihat preview. Foto lama yang tersimpan tetap utuh sampai Anda menekan Simpan; jika batal atau simpan gagal, upload baru dibersihkan otomatis."
            onUploaded={handleImageUploaded}
            onRemove={handleImageRemove}
            removeLabel={
              savedImageSrc
                ? "Kembalikan ke Foto Tersimpan"
                : "Hapus Foto"
            }
          />
          <div className="grid gap-4 md:grid-cols-2">
            <AdminField label="Path / URL Foto">
              <AdminInput
                value={form.imageSrc}
                onChange={(e) => setForm({ ...form, imageSrc: e.target.value })}
                placeholder="/images/gedung-kelas.webp atau URL R2"
              />
            </AdminField>
            <AdminField label="Alt Text Foto">
              <AdminInput
                value={form.imageAlt}
                onChange={(e) => setForm({ ...form, imageAlt: e.target.value })}
                placeholder="Deskripsi singkat foto"
              />
            </AdminField>
          </div>
        </div>

        <div className="grid gap-4 md:grid-cols-2">
          <AdminField label="Teks Tombol Tautan (Opsional)">
            <AdminInput
              value={form.actionLabel}
              onChange={(e) =>
                setForm({ ...form, actionLabel: e.target.value })
              }
              placeholder="Contoh: Buka Halaman PSB"
            />
          </AdminField>
          <AdminField label="Tujuan URL Tombol (Opsional)">
            <AdminInput
              value={form.actionHref}
              onChange={(e) => setForm({ ...form, actionHref: e.target.value })}
              placeholder="/psb"
            />
          </AdminField>
        </div>

        <AdminFeedback status={feedback.status} message={feedback.message} />

        <div className="flex flex-wrap justify-end gap-3">
          {isEditing && (
            <Button type="button" variant="secondary" onClick={resetForm}>
              Batal
            </Button>
          )}
          <Button
            type="button"
            variant="primary"
            disabled={saving}
            onClick={handleSave}
          >
            {saving
              ? "Menyimpan..."
              : isEditing
                ? "Simpan Perubahan"
                : "Publikasikan Kabar"}
          </Button>
        </div>
      </Card>

      <Card reveal={false} hoverLift={false} className="space-y-4 p-6">
        <h2 className="font-heading text-xl font-bold text-ink">
          Daftar Artikel Kabar ({posts.length})
        </h2>
        <div className="divide-y divide-line">
          {posts.map((post) => (
            <div
              key={post.slug}
              className="flex flex-col justify-between gap-3 py-4 sm:flex-row sm:items-center"
            >
              <div className="space-y-1">
                <div className="flex flex-wrap items-center gap-2">
                  <Badge variant="primary-soft">{post.category}</Badge>
                  <Badge
                    variant={
                      post.status === "published" ? "accent-soft" : "neutral"
                    }
                  >
                    {post.status === "published" ? "Published" : "Draft"}
                  </Badge>
                  {post.isPinned && <Badge variant="primary-soft">Disematkan</Badge>}
                  <span className="text-xs text-muted">{post.dateLabel}</span>
                </div>
                <p className="font-heading text-base font-bold text-ink">
                  {post.title}
                </p>
                <p className="text-xs text-muted">/kabar/{post.slug}</p>
              </div>

              <div className="flex shrink-0 items-center gap-2">
                <Button
                  type="button"
                  variant="secondary"
                  size="sm"
                  onClick={() => startEdit(post)}
                >
                  <Pencil className="h-4 w-4" aria-hidden="true" />
                  <span>Edit</span>
                </Button>
                {post.id && (
                  <button
                    type="button"
                    aria-label={`Hapus ${post.title}`}
                    onClick={() => handleDelete(post.id)}
                    className="inline-flex min-h-11 w-11 items-center justify-center rounded-[var(--radius-control)] border border-line text-danger hover:bg-danger/10 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-primary/30 focus-visible:ring-offset-2 focus-visible:ring-offset-surface"
                  >
                    <Trash2 className="h-4 w-4" aria-hidden="true" />
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
}
