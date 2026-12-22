"use client";

import Image from "next/image";
import { Pencil, Plus, Trash2 } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import {
  AdminFeedback,
  AdminField,
  AdminInput,
  AdminSelect,
} from "@/components/admin/AdminPrimitives";
import { R2ImageUploader } from "@/components/admin/R2ImageUploader";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import type { GalleryFilterGroup } from "@/data/gallery";
import type { GalleryItemRecord } from "@/lib/repositories/content";
import { deletePendingR2Object } from "@/lib/r2-client";

interface GalleryEditorProps {
  initialItems: GalleryItemRecord[];
  r2Configured: boolean;
}

interface GalleryFormState {
  id?: string;
  title: string;
  category: string;
  filterGroup: GalleryFilterGroup;
  aspectClass: string;
  imageSrc: string;
  width: number;
  height: number;
  alt: string;
  r2Key: string;
  isCutout: boolean;
  sortOrder: number;
  isVisible: boolean;
}

const EMPTY_GALLERY: GalleryFormState = {
  title: "",
  category: "Kegiatan Santri",
  filterGroup: "Kegiatan Belajar",
  aspectClass: "aspect-[4/3]",
  imageSrc: "",
  width: 1200,
  height: 900,
  alt: "",
  r2Key: "",
  isCutout: false,
  sortOrder: 9,
  isVisible: true,
};

export function GalleryEditor({
  initialItems,
  r2Configured,
}: GalleryEditorProps) {
  const [items, setItems] = useState<GalleryItemRecord[]>(initialItems);
  const [form, setForm] = useState<GalleryFormState>(EMPTY_GALLERY);
  const [isEditing, setIsEditing] = useState(false);
  const [saving, setSaving] = useState(false);
  const [feedback, setFeedback] = useState<{
    status: "idle" | "success" | "error";
    message: string;
  }>({ status: "idle", message: "" });
  /** Key R2 tersimpan dari item yang sedang diedit ("" untuk item baru). */
  const savedR2KeyRef = useRef<string>("");
  /** Snapshot foto tersimpan item yang sedang diedit untuk aksi kembalikan. */
  const savedImageRef = useRef<{
    imageSrc: string;
    width: number;
    height: number;
    r2Key: string;
  }>({ imageSrc: "", width: 1200, height: 900, r2Key: "" });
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

  function handleImageUploaded(res: {
    src: string;
    width: number;
    height: number;
    r2Key: string;
  }) {
    // Ganti foto di sesi yang sama: hapus objek hasil upload sebelumnya yang
    // belum sempat disimpan. Foto tersimpan tidak pernah disentuh.
    deletePendingKey(form.r2Key);
    trackPendingKey(res.r2Key);
    setForm((prev) => ({
      ...prev,
      imageSrc: res.src,
      width: res.width,
      height: res.height,
      r2Key: res.r2Key,
    }));
  }

  function handleImageRemove() {
    deletePendingKey(form.r2Key);
    setForm((prev) => ({
      ...prev,
      imageSrc: savedImageRef.current.imageSrc,
      width: savedImageRef.current.width,
      height: savedImageRef.current.height,
      r2Key: savedImageRef.current.r2Key,
    }));
  }

  async function refreshList() {
    const res = await fetch("/api/admin/gallery");
    if (!res.ok) return;
    const data = (await res.json()) as {
      items: Array<{
        id: string;
        title: string;
        category: string;
        filterGroup: GalleryFilterGroup;
        aspectClass: string;
        r2Key: string | null;
        imageSrc: string;
        width: number;
        height: number;
        alt: string;
        isCutout: boolean;
        sortOrder: number;
        isVisible: boolean;
      }>;
    };
    setItems(
      data.items.map((row) => ({
        id: row.id,
        title: row.title,
        category: row.category,
        filterGroup: row.filterGroup,
        aspectClass: row.aspectClass,
        r2Key: row.r2Key,
        sortOrder: row.sortOrder,
        isVisible: row.isVisible,
        image: {
          src: row.imageSrc,
          width: row.width,
          height: row.height,
          alt: row.alt,
          isCutout: row.isCutout,
        },
      })),
    );
  }

  function clearPendingKeys() {
    for (const key of pendingR2KeysRef.current) {
      void deletePendingR2Object(key);
    }
    pendingR2KeysRef.current.clear();
  }

  function startEdit(item: GalleryItemRecord) {
    // Bersihkan upload sesi sebelumnya yang belum tersimpan.
    clearPendingKeys();
    const savedKey = item.r2Key ?? "";
    savedR2KeyRef.current = savedKey;
    savedImageRef.current = {
      imageSrc: item.image.src,
      width: item.image.width,
      height: item.image.height,
      r2Key: savedKey,
    };
    setSavedImageSrc(item.image.src);
    setIsEditing(true);
    setFeedback({ status: "idle", message: "" });
    setForm({
      id: item.id,
      title: item.title,
      category: item.category,
      filterGroup: item.filterGroup,
      aspectClass: item.aspectClass,
      imageSrc: item.image.src,
      width: item.image.width,
      height: item.image.height,
      alt: item.image.alt,
      r2Key: savedKey,
      isCutout: Boolean(item.image.isCutout),
      sortOrder: item.sortOrder,
      isVisible: item.isVisible,
    });
  }

  function resetForm() {
    clearPendingKeys();
    savedR2KeyRef.current = "";
    savedImageRef.current = {
      imageSrc: "",
      width: 1200,
      height: 900,
      r2Key: "",
    };
    setSavedImageSrc("");
    setIsEditing(false);
    setForm({ ...EMPTY_GALLERY, sortOrder: items.length + 1 });
  }

  async function handleSave() {
    setSaving(true);
    setFeedback({ status: "idle", message: "" });
    try {
      const payload = {
        title: form.title,
        category: form.category,
        filterGroup: form.filterGroup,
        aspectClass: form.aspectClass,
        r2Key: form.r2Key.trim() || null,
        imageSrc: form.imageSrc.trim(),
        width: Number(form.width) || 1200,
        height: Number(form.height) || 900,
        alt: form.alt.trim() || form.title,
        isCutout: form.isCutout,
        sortOrder: Number(form.sortOrder) || 1,
        isVisible: form.isVisible,
      };

      const isUpdate = Boolean(form.id);
      const res = await fetch(
        isUpdate ? `/api/admin/gallery/${form.id}` : "/api/admin/gallery",
        {
          method: isUpdate ? "PUT" : "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload),
        },
      );
      const data = (await res.json()) as { error?: string };
      if (!res.ok) {
        throw new Error(data.error ?? "Gagal menyimpan foto galeri.");
      }

      // Foto yang baru disimpan sah menjadi foto tersimpan; bukan yatim lagi.
      const savedKey = form.r2Key.trim();
      savedR2KeyRef.current = savedKey;
      savedImageRef.current = {
        imageSrc: form.imageSrc,
        width: Number(form.width) || 1200,
        height: Number(form.height) || 900,
        r2Key: savedKey,
      };
      if (savedKey) pendingR2KeysRef.current.delete(savedKey);
      await refreshList();
      resetForm();
      setFeedback({
        status: "success",
        message: isUpdate
          ? "Item galeri berhasil diperbarui."
          : "Foto baru berhasil ditambahkan ke galeri.",
      });
    } catch (err) {
      // Simpan gagal: hapus upload sesi ini yang belum tersimpan agar tidak
      // menjadi yatim, lalu kembalikan preview ke foto tersimpan.
      const currentKey = form.r2Key;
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
          width: savedImageRef.current.width,
          height: savedImageRef.current.height,
          r2Key: savedImageRef.current.r2Key,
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

  async function handleDelete(id: string) {
    if (!window.confirm("Hapus foto ini dari galeri?")) return;
    try {
      const res = await fetch(`/api/admin/gallery/${id}`, { method: "DELETE" });
      const data = (await res.json()) as { error?: string };
      if (!res.ok) throw new Error(data.error ?? "Gagal menghapus foto.");
      await refreshList();
      if (form.id === id) resetForm();
      setFeedback({ status: "success", message: "Foto berhasil dihapus." });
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
            {isEditing ? "Edit Foto Galeri" : "Tambah Foto Galeri"}
          </h2>
          {isEditing && (
            <Button type="button" variant="ghost" size="sm" onClick={resetForm}>
              <Plus className="h-4 w-4" aria-hidden="true" />
              <span>Tambah Baru</span>
            </Button>
          )}
        </div>

        <R2ImageUploader
          folder="gallery"
          r2Configured={r2Configured}
          preview={
            form.imageSrc
              ? {
                  src: form.imageSrc,
                  width: form.width,
                  height: form.height,
                  r2Key: form.r2Key || undefined,
                  alt: form.alt,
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

        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          <AdminField label="Judul Foto">
            <AdminInput
              value={form.title}
              onChange={(e) => setForm({ ...form, title: e.target.value })}
              placeholder="Contoh: Kegiatan Sorogan Ba'da Maghrib"
            />
          </AdminField>
          <AdminField label="Label Kategori Singkat">
            <AdminInput
              value={form.category}
              onChange={(e) => setForm({ ...form, category: e.target.value })}
            />
          </AdminField>
          <AdminField label="Grup Filter Galeri">
            <AdminSelect
              value={form.filterGroup}
              onChange={(e) =>
                setForm({
                  ...form,
                  filterGroup: e.target.value as GalleryFilterGroup,
                })
              }
            >
              <option value="Lingkungan & Fasilitas">
                Lingkungan &amp; Fasilitas
              </option>
              <option value="Kegiatan Belajar">Kegiatan Belajar</option>
              <option value="Kepesantrenan">Kepesantrenan</option>
            </AdminSelect>
          </AdminField>
          <AdminField label="Rasio Masonry">
            <AdminSelect
              value={form.aspectClass}
              onChange={(e) =>
                setForm({ ...form, aspectClass: e.target.value })
              }
            >
              <option value="aspect-[4/3]">Landscape (4:3)</option>
              <option value="aspect-[16/10]">Lebar (16:10)</option>
              <option value="aspect-square">Persegi (1:1)</option>
              <option value="aspect-[4/5]">Portrait (4:5)</option>
              <option value="aspect-[3/4]">Portrait Tinggi (3:4)</option>
            </AdminSelect>
          </AdminField>
          <AdminField label="Urutan Tampil (1–8 muncul di Beranda)">
            <AdminInput
              type="number"
              value={form.sortOrder}
              onChange={(e) =>
                setForm({ ...form, sortOrder: Number(e.target.value) || 1 })
              }
            />
          </AdminField>
          <div className="flex items-end pb-1">
            <label className="flex min-h-11 w-full cursor-pointer items-center gap-2.5 rounded-[var(--radius-control)] border border-line bg-cream/60 px-3.5 text-sm font-medium text-ink transition-colors focus-within:ring-4 focus-within:ring-primary/30 focus-within:ring-offset-2 focus-within:ring-offset-surface">
              <input
                type="checkbox"
                checked={form.isVisible}
                onChange={(e) =>
                  setForm({ ...form, isVisible: e.target.checked })
                }
                className="h-4 w-4 accent-primary"
              />
              <span>Tampilkan di website publik</span>
            </label>
          </div>
        </div>

        <div className="grid gap-4 md:grid-cols-2">
          <AdminField label="URL / Path Gambar">
            <AdminInput
              value={form.imageSrc}
              onChange={(e) => setForm({ ...form, imageSrc: e.target.value })}
              placeholder="/images/gedung-kelas.webp atau URL R2"
            />
          </AdminField>
          <AdminField label="Alt Text (Aksesibilitas)">
            <AdminInput
              value={form.alt}
              onChange={(e) => setForm({ ...form, alt: e.target.value })}
              placeholder="Deskripsi foto untuk pembaca layar"
            />
          </AdminField>
        </div>

        <AdminFeedback status={feedback.status} message={feedback.message} />

        <div className="flex justify-end gap-3">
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
                ? "Simpan Perubahan Foto"
                : "Tambah ke Galeri"}
          </Button>
        </div>
      </Card>

      <Card reveal={false} hoverLift={false} className="space-y-4 p-6">
        <h2 className="font-heading text-xl font-bold text-ink">
          Daftar Foto Galeri ({items.length})
        </h2>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {items.map((item) => (
            <div
              key={item.id}
              className="flex flex-col justify-between gap-3 rounded-[var(--radius-card)] border border-line bg-cream/50 p-4"
            >
              <div className="space-y-2.5">
                <div className="aspect-[16/10] w-full overflow-hidden rounded-[var(--radius-control)] bg-primary-soft/40">
                  <Image
                    src={item.image.src}
                    alt={item.image.alt}
                    width={item.image.width}
                    height={item.image.height}
                    className="h-full w-full object-cover"
                  />
                </div>
                <div className="flex flex-wrap items-center gap-1.5">
                  <Badge variant="primary-soft">#{item.sortOrder}</Badge>
                  <Badge variant="neutral">{item.filterGroup}</Badge>
                  {!item.isVisible && (
                    <Badge variant="accent-soft">Tersembunyi</Badge>
                  )}
                </div>
                <p className="font-heading text-base font-bold text-ink">
                  {item.title}
                </p>
              </div>

              <div className="flex items-center justify-between gap-2 border-t border-line pt-3">
                <Button
                  type="button"
                  variant="secondary"
                  size="sm"
                  onClick={() => startEdit(item)}
                >
                  <Pencil className="h-4 w-4" aria-hidden="true" />
                  <span>Edit</span>
                </Button>
                <button
                  type="button"
                  aria-label={`Hapus ${item.title}`}
                  onClick={() => handleDelete(item.id)}
                  className="inline-flex min-h-11 w-11 items-center justify-center rounded-[var(--radius-control)] border border-line text-danger hover:bg-danger/10 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-primary/30 focus-visible:ring-offset-2 focus-visible:ring-offset-surface"
                >
                  <Trash2 className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
}
