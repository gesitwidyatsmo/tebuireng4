"use client";

import { Upload } from "lucide-react";
import { useState, type ChangeEvent } from "react";
import type { R2Folder } from "@/lib/r2";

interface UploadResult {
  src: string;
  width: number;
  height: number;
  r2Key: string;
}

interface R2ImageUploaderProps {
  folder: R2Folder;
  r2Configured: boolean;
  onUploaded: (result: UploadResult) => void;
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

export function R2ImageUploader({
  folder,
  r2Configured,
  onUploaded,
}: R2ImageUploaderProps) {
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState("");

  async function handleFileChange(event: ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0];
    event.target.value = "";
    if (!file) return;

    setError("");
    setUploading(true);

    try {
      const { blob, width, height } = await compressToWebp(file);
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

      if (!presignRes.ok || !presignData.uploadUrl || !presignData.key || !presignData.publicUrl) {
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

      onUploaded({
        src: presignData.publicUrl,
        width,
        height,
        r2Key: presignData.key,
      });
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Gagal mengunggah gambar.",
      );
    } finally {
      setUploading(false);
    }
  }

  return (
    <div className="space-y-2">
      <div className="flex flex-wrap items-center gap-3">
        <label
          className={`inline-flex min-h-11 cursor-pointer items-center gap-2 rounded-[var(--radius-control)] border border-primary bg-surface px-4 text-sm font-semibold text-primary transition-colors hover:bg-primary-soft focus-within:ring-4 focus-within:ring-primary/30 focus-within:ring-offset-2 focus-within:ring-offset-surface ${
            !r2Configured || uploading
              ? "pointer-events-none cursor-not-allowed opacity-55"
              : ""
          }`}
        >
          <Upload className="h-4 w-4 shrink-0" aria-hidden="true" />
          <span>
            {uploading ? "Mengompresi & mengunggah..." : "Upload Foto ke R2 (Auto WebP)"}
          </span>
          <input
            type="file"
            accept="image/webp,image/jpeg,image/png,image/avif"
            disabled={!r2Configured || uploading}
            onChange={handleFileChange}
            className="sr-only"
          />
        </label>
        {uploading && (
          <span role="status" className="text-xs text-muted">
            Mohon tunggu, foto dikonversi ke WebP lalu diunggah.
          </span>
        )}
      </div>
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
}
