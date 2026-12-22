"use client";

import { useEffect, useRef, useState } from "react";
import {
  AdminFeedback,
  AdminField,
  AdminInput,
  AdminTextarea,
} from "@/components/admin/AdminPrimitives";
import { R2ImageUploader } from "@/components/admin/R2ImageUploader";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import type {
  HeroDisplayMode,
  HeroDisplaySettings,
  MediaAsset,
} from "@/data/site";
import type { SiteContentBundle } from "@/lib/repositories/content";
import { deletePendingR2Object } from "@/lib/r2-client";

interface HeroEditorProps {
  initialSite: SiteContentBundle;
  r2Configured: boolean;
}

export function HeroEditor({ initialSite, r2Configured }: HeroEditorProps) {
  const [mode, setMode] = useState<HeroDisplayMode>(
    initialSite.heroSettings.mode,
  );
  const [showPsbBadge, setShowPsbBadge] = useState(
    initialSite.heroSettings.showPsbBadge,
  );
  const [eyebrowText, setEyebrowText] = useState(
    initialSite.heroSettings.eyebrowText,
  );
  const [primaryCta, setPrimaryCta] = useState(
    initialSite.heroSettings.primaryCta,
  );
  const [secondaryCta, setSecondaryCta] = useState(
    initialSite.heroSettings.secondaryCta,
  );
  const [headline, setHeadline] = useState(initialSite.heroCopy.headline);
  const [subheadline, setSubheadline] = useState(
    initialSite.heroCopy.subheadline,
  );
  const [closingCta, setClosingCta] = useState(initialSite.closingCta);
  const [heroImage, setHeroImage] = useState<MediaAsset>(
    initialSite.siteMedia.heroCutout,
  );
  /** Foto hero terakhir yang sudah tersimpan di server. */
  const savedHeroImageRef = useRef<MediaAsset>({
    ...initialSite.siteMedia.heroCutout,
  });
  /** Key R2 terakhir yang sudah tersimpan di server sebagai foto hero. */
  const savedHeroR2KeyRef = useRef<string>(
    initialSite.siteMedia.heroCutout.r2Key ?? "",
  );
  /**
   * Key R2 dari upload sesi ini yang belum pernah tersimpan.
   * Key di sini wajib dihapus saat diganti, dihapus, dibatalkan, atau simpan gagal.
   */
  const pendingR2KeysRef = useRef<Set<string>>(new Set());

  const [saving, setSaving] = useState(false);
  const [feedback, setFeedback] = useState<{
    status: "idle" | "success" | "error";
    message: string;
  }>({ status: "idle", message: "" });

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

  function handleHeroImageUploaded(res: {
    src: string;
    width: number;
    height: number;
    r2Key: string;
  }) {
    const previousKey = heroImage.r2Key;
    // Ganti foto di sesi yang sama: hapus objek hasil upload sebelumnya
    // yang belum sempat disimpan. Key hero lama yang tersimpan tidak disentuh.
    if (previousKey && pendingR2KeysRef.current.has(previousKey)) {
      void deletePendingR2Object(previousKey);
      pendingR2KeysRef.current.delete(previousKey);
    }
    trackPendingKey(res.r2Key);
    setHeroImage((prev) => ({
      ...prev,
      src: res.src,
      width: res.width,
      height: res.height,
      r2Key: res.r2Key,
    }));
  }

  function handleHeroImageRemove() {
    const currentKey = heroImage.r2Key;
    if (currentKey && pendingR2KeysRef.current.has(currentKey)) {
      void deletePendingR2Object(currentKey);
      pendingR2KeysRef.current.delete(currentKey);
    }
    setHeroImage({ ...savedHeroImageRef.current });
  }

  function applyPreset(nextMode: HeroDisplayMode) {
    const preset: HeroDisplaySettings = initialSite.heroPresets[nextMode];
    setMode(nextMode);
    if (preset) {
      setShowPsbBadge(preset.showPsbBadge);
      setEyebrowText(preset.eyebrowText);
      setPrimaryCta(preset.primaryCta);
      setSecondaryCta(preset.secondaryCta);
    }
  }

  function resetToSaved() {
    for (const key of pendingR2KeysRef.current) {
      void deletePendingR2Object(key);
    }
    pendingR2KeysRef.current.clear();
    setMode(initialSite.heroSettings.mode);
    setShowPsbBadge(initialSite.heroSettings.showPsbBadge);
    setEyebrowText(initialSite.heroSettings.eyebrowText);
    setPrimaryCta(initialSite.heroSettings.primaryCta);
    setSecondaryCta(initialSite.heroSettings.secondaryCta);
    setHeadline(initialSite.heroCopy.headline);
    setSubheadline(initialSite.heroCopy.subheadline);
    setClosingCta(initialSite.closingCta);
    setHeroImage({ ...savedHeroImageRef.current });
    setFeedback({ status: "idle", message: "" });
  }

  async function handleSave() {
    setSaving(true);
    setFeedback({ status: "idle", message: "" });
    try {
      const res = await fetch("/api/admin/hero", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          mode,
          showPsbBadge,
          eyebrowText,
          primaryCta,
          secondaryCta,
          headline,
          subheadline,
          closingCta,
          heroImage,
        }),
      });
      const data = (await res.json()) as { error?: string };
      if (!res.ok) {
        throw new Error(data.error ?? "Gagal menyimpan pengaturan Hero.");
      }
      // Foto yang baru disimpan sah menjadi foto tersimpan; bukan yatim lagi.
      savedHeroImageRef.current = { ...heroImage };
      savedHeroR2KeyRef.current = heroImage.r2Key ?? "";
      if (heroImage.r2Key) {
        pendingR2KeysRef.current.delete(heroImage.r2Key);
      }
      setFeedback({
        status: "success",
        message: "Pengaturan Hero & CTA penutup berhasil disimpan dan dipublikasikan.",
      });
    } catch (err) {
      // Simpan gagal: hapus upload sesi ini yang belum tersimpan agar tidak
      // menjadi yatim, lalu kembalikan preview ke foto tersimpan. Foto hero
      // lama yang tersimpan tetap utuh.
      const pendingKey = heroImage.r2Key;
      if (
        pendingKey &&
        pendingR2KeysRef.current.has(pendingKey) &&
        pendingKey !== savedHeroR2KeyRef.current
      ) {
        void deletePendingR2Object(pendingKey);
        pendingR2KeysRef.current.delete(pendingKey);
        setHeroImage({ ...savedHeroImageRef.current });
      }
      setFeedback({
        status: "error",
        message: err instanceof Error ? err.message : "Terjadi kesalahan.",
      });
    } finally {
      setSaving(false);
    }
  }

  return (
    <div className="space-y-6">
      <Card reveal={false} hoverLift={false} className="space-y-5 p-6">
        <div className="space-y-1">
          <h2 className="font-heading text-xl font-bold text-ink">
            Mode Tampilan Hero Beranda
          </h2>
          <p className="text-sm text-muted">
            Beralih cepat antara mode musim pendaftaran (<strong>PSB Aktif</strong>)
            dan mode profil pondok di luar musim puncak (<strong>Profil Pondok</strong>).
          </p>
        </div>

        <div
          role="group"
          aria-label="Pilih mode tampilan hero"
          className="grid gap-3 sm:grid-cols-2"
        >
          <button
            type="button"
            aria-pressed={mode === "psb"}
            onClick={() => applyPreset("psb")}
            className={`min-h-11 rounded-[var(--radius-control)] border p-4 text-left transition-colors focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-primary/30 focus-visible:ring-offset-2 focus-visible:ring-offset-surface ${
              mode === "psb"
                ? "border-primary bg-primary-soft/60 ring-2 ring-primary/20"
                : "border-line bg-surface hover:bg-cream"
            }`}
          >
            <p className="font-heading text-base font-bold text-ink">
              Mode PSB Aktif
            </p>
            <p className="text-xs leading-relaxed text-muted">
              Menampilkan badge status gelombang, eyebrow PSB, dan CTA Daftar PSB.
            </p>
          </button>

          <button
            type="button"
            aria-pressed={mode === "profil"}
            onClick={() => applyPreset("profil")}
            className={`min-h-11 rounded-[var(--radius-control)] border p-4 text-left transition-colors focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-primary/30 focus-visible:ring-offset-2 focus-visible:ring-offset-surface ${
              mode === "profil"
                ? "border-primary bg-primary-soft/60 ring-2 ring-primary/20"
                : "border-line bg-surface hover:bg-cream"
            }`}
          >
            <p className="font-heading text-base font-bold text-ink">
              Mode Profil Pondok
            </p>
            <p className="text-xs leading-relaxed text-muted">
              Fokus pada profil pesantren &amp; program pendidikan sepanjang tahun.
            </p>
          </button>
        </div>

        <label className="flex min-h-11 cursor-pointer items-center gap-3 rounded-[var(--radius-control)] border border-line bg-cream/60 px-4 py-2.5 text-sm font-medium text-ink transition-colors focus-within:ring-4 focus-within:ring-primary/30 focus-within:ring-offset-2 focus-within:ring-offset-surface">
          <input
            type="checkbox"
            checked={showPsbBadge}
            onChange={(e) => setShowPsbBadge(e.target.checked)}
            className="h-4 w-4 accent-primary focus-visible:outline-none"
          />
          <span>Tampilkan badge status gelombang PSB di atas judul Hero</span>
        </label>

        <div className="grid gap-4 md:grid-cols-2">
          <AdminField label="Teks Eyebrow Hero" htmlFor="hero-eyebrow">
            <AdminInput
              id="hero-eyebrow"
              value={eyebrowText}
              onChange={(e) => setEyebrowText(e.target.value)}
            />
          </AdminField>

          <AdminField label="Judul Utama (H1)" htmlFor="hero-headline">
            <AdminInput
              id="hero-headline"
              value={headline}
              onChange={(e) => setHeadline(e.target.value)}
            />
          </AdminField>
        </div>

        <AdminField label="Subjudul Hero" htmlFor="hero-sub">
          <AdminTextarea
            id="hero-sub"
            rows={2}
            value={subheadline}
            onChange={(e) => setSubheadline(e.target.value)}
          />
        </AdminField>

        <div className="grid gap-4 md:grid-cols-2">
          <AdminField label="Label CTA Primer (Emas)" htmlFor="hero-cta1-label">
            <AdminInput
              id="hero-cta1-label"
              value={primaryCta.label}
              onChange={(e) =>
                setPrimaryCta({ ...primaryCta, label: e.target.value })
              }
            />
          </AdminField>
          <AdminField label="URL CTA Primer" htmlFor="hero-cta1-href">
            <AdminInput
              id="hero-cta1-href"
              value={primaryCta.href}
              onChange={(e) =>
                setPrimaryCta({ ...primaryCta, href: e.target.value })
              }
            />
          </AdminField>
          <AdminField label="Label CTA Sekunder" htmlFor="hero-cta2-label">
            <AdminInput
              id="hero-cta2-label"
              value={secondaryCta.label}
              onChange={(e) =>
                setSecondaryCta({ ...secondaryCta, label: e.target.value })
              }
            />
          </AdminField>
          <AdminField label="URL CTA Sekunder" htmlFor="hero-cta2-href">
            <AdminInput
              id="hero-cta2-href"
              value={secondaryCta.href}
              onChange={(e) =>
                setSecondaryCta({ ...secondaryCta, href: e.target.value })
              }
            />
          </AdminField>
        </div>

        <div className="space-y-3 border-t border-line pt-4">
          <p className="text-sm font-semibold text-ink">Foto Utama Hero</p>
          <R2ImageUploader
            folder="hero"
            r2Configured={r2Configured}
            preview={heroImage}
            previewAspectClass="aspect-[4/4]"
            disabled={saving}
            helperText="Unggah foto baru untuk melihat preview. Foto lama yang tersimpan tetap utuh sampai Anda menekan Simpan; jika batal atau simpan gagal, upload baru dibersihkan otomatis."
            onUploaded={handleHeroImageUploaded}
            onRemove={handleHeroImageRemove}
            removeLabel="Kembalikan ke Foto Tersimpan"
          />
          <div className="grid gap-4 md:grid-cols-2">
            <AdminField label="Path / URL Gambar Hero" htmlFor="hero-img-src">
              <AdminInput
                id="hero-img-src"
                value={heroImage.src}
                onChange={(e) =>
                  setHeroImage((prev) => ({ ...prev, src: e.target.value }))
                }
              />
            </AdminField>
            <AdminField label="Alt Text Gambar Hero" htmlFor="hero-img-alt">
              <AdminInput
                id="hero-img-alt"
                value={heroImage.alt}
                onChange={(e) =>
                  setHeroImage((prev) => ({ ...prev, alt: e.target.value }))
                }
              />
            </AdminField>
          </div>
        </div>
      </Card>

      <Card reveal={false} hoverLift={false} className="space-y-4 p-6">
        <h2 className="font-heading text-xl font-bold text-ink">
          CTA Penutup (Bagian Bawah Halaman)
        </h2>
        <div className="grid gap-4 md:grid-cols-2">
          <AdminField label="Eyebrow CTA Penutup" htmlFor="closing-eyebrow">
            <AdminInput
              id="closing-eyebrow"
              value={closingCta.eyebrow}
              onChange={(e) =>
                setClosingCta({ ...closingCta, eyebrow: e.target.value })
              }
            />
          </AdminField>
          <AdminField label="Headline CTA Penutup" htmlFor="closing-headline">
            <AdminInput
              id="closing-headline"
              value={closingCta.headline}
              onChange={(e) =>
                setClosingCta({ ...closingCta, headline: e.target.value })
              }
            />
          </AdminField>
        </div>
        <AdminField label="Deskripsi CTA Penutup" htmlFor="closing-desc">
          <AdminTextarea
            id="closing-desc"
            rows={2}
            value={closingCta.description}
            onChange={(e) =>
              setClosingCta({ ...closingCta, description: e.target.value })
            }
          />
        </AdminField>
        <div className="grid gap-4 md:grid-cols-2">
          <AdminField label="Label Tombol Primer" htmlFor="closing-btn1">
            <AdminInput
              id="closing-btn1"
              value={closingCta.primaryCtaLabel}
              onChange={(e) =>
                setClosingCta({
                  ...closingCta,
                  primaryCtaLabel: e.target.value,
                })
              }
            />
          </AdminField>
          <AdminField label="Label Tombol WhatsApp" htmlFor="closing-btn2">
            <AdminInput
              id="closing-btn2"
              value={closingCta.secondaryCtaLabel}
              onChange={(e) =>
                setClosingCta({
                  ...closingCta,
                  secondaryCtaLabel: e.target.value,
                })
              }
            />
          </AdminField>
        </div>
      </Card>

      <AdminFeedback status={feedback.status} message={feedback.message} />

      <div className="flex flex-wrap justify-end gap-3">
        <Button
          type="button"
          variant="secondary"
          disabled={saving}
          onClick={resetToSaved}
        >
          Batal
        </Button>
        <Button type="button" variant="primary" disabled={saving} onClick={handleSave}>
          {saving ? "Menyimpan..." : "Simpan Pengaturan Hero & CTA"}
        </Button>
      </div>
    </div>
  );
}
