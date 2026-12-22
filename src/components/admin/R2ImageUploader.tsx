"use client";

import { Check, ImageUp, Trash2, Upload } from "lucide-react";
import {
  forwardRef,
  useCallback,
  useEffect,
  useImperativeHandle,
  useRef,
  useState,
  type ChangeEvent,
} from "react";
import { Button } from "@/components/ui/Button";
import { cn } from "@/lib/cn";
import type { R2Folder } from "@/lib/r2";

// Catatan: upload ke R2 dilakukan bertahap. Saat file dipilih, foto hanya
// dikompresi ke WebP dan ditampilkan sebagai preview lokal (object URL).
// Upload ke R2 baru dijalankan saat komponen pemanggil memanggil
// `uploadToR2()` pada aksi Simpan. Jika batal/gagal, tidak ada objek R2 yang
// terlanjur dibuat; pembersihan objek R2 yang sudah tersimpan tetap menjadi
// tanggung jawab komponen pemanggil lewat onUploaded/onRemove.
export interface UploadResult {
  src: string;
  width: number;
  height: number;
  r2Key: string;
}

export interface R2ImageUploaderHandle {
  /** Unggah foto yang sedang distage ke R2. Mengembalikan null jika tidak ada staging. */
  uploadToR2: () => Promise<UploadResult | null>;
  /** Buang foto staging lokal (tanpa menyentuh R2). */
  clearStaged: () => void;
}

export interface UploadedMediaValue {
  src: string;
  width: number;
  height: number;
  r2Key?: string;
  alt?: string;
}

interface R2ImageUploaderProps {
  folder: R2Folder;
  r2Configured: boolean;
  onUploaded: (result: UploadResult) => void;
  /** Nilai foto saat ini untuk ditampilkan sebagai preview. */
  preview?: UploadedMediaValue | null;
  /** Label aksi hapus foto / kembalikan ke default (opsional). */
  onRemove?: () => void;
  removeLabel?: string;
  /** Label tombol pilih foto (opsional, default: Pilih Foto (Auto WebP)). */
  uploadLabel?: string;
  /** Teks bantuan ringkas di bawah/preview. */
  helperText?: string;
  /** Nonaktifkan tombol pilih/hapus saat sedang menyimpan. */
  disabled?: boolean;
  /** Kelas rasio kotak preview (default: 4:3). */
  previewAspectClass?: string;
}

interface StagedImage {
  blob: Blob;
  previewUrl: string;
  width: number;
  height: number;
}

async function compressToWebp(file: File): Promise<{
  blob: Blob;
  width: number;
  height: number;
}> {
  const bitmap = await createImageBitmap(file);
  const maxWidth = 1600;
  const scale = bitmap.width > maxWidth ? maxWidth / bitmap.width : 1;
  const targetWidth = Math.max(1, Math.round(bitmap.width * scale));
  const targetHeight = Math.max(1, Math.round(bitmap.height * scale));

  const canvas = document.createElement("canvas");
  canvas.width = targetWidth;
  canvas.height = targetHeight;

  const ctx = canvas.getContext("2d");
  if (!ctx) {
    bitmap.close();
    throw new Error("Gagal memproses kanvas gambar.");
  }

  ctx.drawImage(bitmap, 0, 0, targetWidth, targetHeight);
  bitmap.close();

  const blob = await new Promise<Blob | null>((resolve) =>
    canvas.toBlob(resolve, "image/webp", 0.85),
  );

  if (!blob) {
    throw new Error("Gagal mengonversi gambar ke WebP.");
  }

  return { blob, width: targetWidth, height: targetHeight };
}

export const R2ImageUploader = forwardRef<
  R2ImageUploaderHandle,
  R2ImageUploaderProps
>(function R2ImageUploader(
  {
    folder,
    r2Configured,
    onUploaded,
    preview,
    onRemove,
    removeLabel = "Hapus Foto",
    uploadLabel = "Pilih Foto (Auto WebP)",
    helperText,
    disabled = false,
    previewAspectClass = "aspect-[4/3]",
  },
  ref,
) {
  const [staged, setStaged] = useState<StagedImage | null>(null);
  const [compressing, setCompressing] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState("");

  const stagedRef = useRef<StagedImage | null>(null);
  const uploadPromiseRef = useRef<Promise<UploadResult | null> | null>(null);

  const isBusy = compressing || uploading || disabled;
  const activePreview: UploadedMediaValue | null = staged
    ? {
        src: staged.previewUrl,
        width: staged.width,
        height: staged.height,
        r2Key: undefined,
        alt: preview?.alt,
      }
    : preview?.src?.trim()
      ? preview
      : null;
  const hasStaged = Boolean(staged);
  const hasPreview = Boolean(activePreview?.src?.trim());
  const previewAlt =
    activePreview?.alt?.trim() || "Preview foto yang akan diunggah";

  const revokeStaged = useCallback(() => {
    const current = stagedRef.current;
    if (!current) return;
    URL.revokeObjectURL(current.previewUrl);
    stagedRef.current = null;
    setStaged(null);
  }, []);

  const clearStaged = useCallback(() => {
    revokeStaged();
    setError("");
  }, [revokeStaged]);

  // Bersihkan object URL saat komponen dilepas.
  useEffect(() => {
    return () => {
      const current = stagedRef.current;
      if (current) {
        URL.revokeObjectURL(current.previewUrl);
        stagedRef.current = null;
      }
    };
  }, []);

  const uploadToR2 = useCallback((): Promise<UploadResult | null> => {
    const current = stagedRef.current;
    if (!current) return Promise.resolve(null);
    if (uploadPromiseRef.current) return uploadPromiseRef.current;

    const promise = (async (): Promise<UploadResult | null> => {
      setError("");
      setUploading(true);
      try {
        const { blob, width, height } = current;
        const presignRes = await fetch("/api/admin/media/presign", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            folder,
            contentType: "image/webp",
            contentLength: blob.size,
          }),
        });

        const presignData = (await presignRes.json()) as {
          uploadUrl?: string;
          key?: string;
          publicUrl?: string;
          error?: string;
        };

        if (
          !presignRes.ok ||
          !presignData.uploadUrl ||
          !presignData.key ||
          !presignData.publicUrl
        ) {
          throw new Error(presignData.error ?? "Gagal meminta URL upload R2.");
        }

        const putRes = await fetch(presignData.uploadUrl, {
          method: "PUT",
          headers: {
            "Content-Type": "image/webp",
          },
          body: blob,
        });

        if (!putRes.ok) {
          throw new Error("Gagal mengunggah gambar ke Cloudflare R2.");
        }

        const result: UploadResult = {
          src: presignData.publicUrl,
          width,
          height,
          r2Key: presignData.key,
        };

        // Hanya bersihkan staging bila masih objek yang sama (belum diganti
        // pilihan lain selama proses upload).
        if (stagedRef.current === current) {
          URL.revokeObjectURL(current.previewUrl);
          stagedRef.current = null;
          setStaged(null);
        }

        onUploaded(result);
        return result;
      } catch (err) {
        const message =
          err instanceof Error ? err.message : "Gagal mengunggah gambar.";
        setError(message);
        throw err instanceof Error ? err : new Error(message);
      } finally {
        setUploading(false);
        uploadPromiseRef.current = null;
      }
    })();

    uploadPromiseRef.current = promise;
    return promise;
  }, [folder, onUploaded]);

  useImperativeHandle(
    ref,
    () => ({ uploadToR2, clearStaged }),
    [uploadToR2, clearStaged],
  );

  function handleRemove() {
    clearStaged();
    if (!onRemove) return;
    onRemove();
  }

  async function handleFileChange(event: ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0];
    event.target.value = "";
    if (!file) return;

    setError("");
    setCompressing(true);

    try {
      const { blob, width, height } = await compressToWebp(file);
      const previewUrl = URL.createObjectURL(blob);
      const previous = stagedRef.current;
      const next: StagedImage = { blob, previewUrl, width, height };
      stagedRef.current = next;
      setStaged(next);
      if (previous) {
        URL.revokeObjectURL(previous.previewUrl);
      }
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Gagal memproses gambar.",
      );
    } finally {
      setCompressing(false);
    }
  }

  return (
    <div className="space-y-3">
      {hasPreview && activePreview && (
        <div className="grid gap-4 rounded-[var(--radius-card)] border border-line bg-cream/50 p-3 sm:grid-cols-[minmax(0,220px)_minmax(0,1fr)] sm:items-start">
          <div
            className={cn(
              "relative w-full overflow-hidden rounded-[var(--radius-control)] border border-line bg-primary-soft/40",
              previewAspectClass,
            )}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={activePreview.src}
              alt={previewAlt}
              className="h-full w-full object-contain"
            />
          </div>
          <div className="space-y-2 sm:pt-1">
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-primary/20 bg-primary-soft px-2.5 py-1 text-xs font-semibold text-primary">
                <Check className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                <span>Preview Foto</span>
              </span>
              {activePreview.width > 0 && activePreview.height > 0 && (
                <span className="text-xs text-muted tabular-nums">
                  {activePreview.width} × {activePreview.height} px
                </span>
              )}
              {hasStaged ? (
                <span className="inline-flex items-center gap-1 rounded-full border border-accent/30 bg-accent-soft px-2.5 py-1 text-xs font-medium text-ink">
                  <Upload className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  <span>Siap diunggah saat Simpan</span>
                </span>
              ) : activePreview.r2Key ? (
                <span className="inline-flex items-center gap-1 rounded-full border border-line bg-surface px-2.5 py-1 text-xs font-medium text-ink">
                  <ImageUp className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  <span>Tersimpan di R2</span>
                </span>
              ) : (
                <span className="rounded-full border border-line bg-surface px-2.5 py-1 text-xs font-medium text-muted">
                  Path lokal (belum di R2)
                </span>
              )}
            </div>
            <p className="text-xs leading-relaxed text-muted break-all">
              {hasStaged ? "Preview lokal — belum diunggah ke R2." : activePreview.src}
            </p>
            {activePreview.alt?.trim() && (
              <p className="text-xs leading-relaxed text-muted">
                Alt: <span className="text-ink">{activePreview.alt.trim()}</span>
              </p>
            )}
            {onRemove && (
              <Button
                type="button"
                variant="secondary"
                size="sm"
                disabled={isBusy}
                onClick={handleRemove}
                className="min-h-10"
              >
                <Trash2 className="h-4 w-4" aria-hidden="true" />
                <span>{removeLabel}</span>
              </Button>
            )}
          </div>
        </div>
      )}

      <div className="flex flex-wrap items-center gap-3">
        <label
          className={`inline-flex min-h-11 cursor-pointer items-center gap-2 rounded-[var(--radius-control)] border border-primary bg-surface px-4 text-sm font-semibold text-primary transition-colors hover:bg-primary-soft focus-within:ring-4 focus-within:ring-primary/30 focus-within:ring-offset-2 focus-within:ring-offset-surface ${
            !r2Configured || isBusy
              ? "pointer-events-none cursor-not-allowed opacity-55"
              : ""
          }`}
        >
          <Upload className="h-4 w-4 shrink-0" aria-hidden="true" />
          <span>
            {compressing
              ? "Mengompresi foto..."
              : uploading
                ? "Mengunggah ke R2..."
                : hasPreview
                  ? "Ganti Foto"
                  : uploadLabel}
          </span>
          <input
            type="file"
            accept="image/webp,image/jpeg,image/png,image/avif"
            disabled={!r2Configured || isBusy}
            onChange={handleFileChange}
            className="sr-only"
          />
        </label>
        {compressing && (
          <span role="status" className="text-xs text-muted">
            Mohon tunggu, foto dikonversi ke WebP untuk preview lokal.
          </span>
        )}
        {uploading && (
          <span role="status" className="text-xs text-muted">
            Mengunggah foto yang dipilih ke Cloudflare R2...
          </span>
        )}
      </div>
      {helperText && (
        <p className="text-xs leading-relaxed text-muted">{helperText}</p>
      )}
      {!r2Configured && (
        <p className="rounded-[var(--radius-control)] border border-dashed border-line bg-cream/60 px-3 py-2 text-xs leading-relaxed text-muted">
          Cloudflare R2 belum aktif di{" "}
          <code className="rounded bg-surface px-1 py-0.5 font-medium text-ink">
            .env.local
          </code>{" "}
          — gunakan path lokal (mis.{" "}
          <code className="rounded bg-surface px-1 py-0.5 font-medium text-ink">
            /images/...
          </code>
          ) atau lengkapi kredensial R2.
        </p>
      )}
      {error && (
        <p role="alert" className="text-xs font-medium text-danger">
          {error}
        </p>
      )}
    </div>
  );
});
