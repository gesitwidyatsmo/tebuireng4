"use client";

import { useState } from "react";
import {
  AdminFeedback,
  AdminField,
  AdminInput,
  AdminTextarea,
} from "@/components/admin/AdminPrimitives";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import type { EducationUnit, UnitSlug } from "@/data/units";
import type { SiteContentBundle } from "@/lib/repositories/content";

interface UnitsAndSiteEditorProps {
  initialUnits: EducationUnit[];
  initialSite: SiteContentBundle;
}

export function UnitsAndSiteEditor({
  initialUnits,
  initialSite,
}: UnitsAndSiteEditorProps) {
  const [selectedSlug, setSelectedSlug] = useState<UnitSlug>("smpit");
  const [units, setUnits] = useState<EducationUnit[]>(initialUnits);
  const activeUnit = units.find((u) => u.slug === selectedSlug) ?? units[0];

  const [site, setSite] = useState(initialSite.site);
  const [visi, setVisi] = useState(initialSite.visiMisi.visi);
  const [misiText, setMisiText] = useState(
    initialSite.visiMisi.misi.join("\n"),
  );
  const [tujuanText, setTujuanText] = useState(
    initialSite.visiMisi.tujuan.join("\n"),
  );
  const [facilitiesText, setFacilitiesText] = useState(
    initialSite.facilities.join("\n"),
  );

  const [savingUnit, setSavingUnit] = useState(false);
  const [unitFeedback, setUnitFeedback] = useState<{
    status: "idle" | "success" | "error";
    message: string;
  }>({ status: "idle", message: "" });

  const [savingSite, setSavingSite] = useState(false);
  const [siteFeedback, setSiteFeedback] = useState<{
    status: "idle" | "success" | "error";
    message: string;
  }>({ status: "idle", message: "" });

  function updateActiveUnit(patch: Partial<EducationUnit>) {
    setUnits(
      units.map((u) => (u.slug === activeUnit.slug ? { ...u, ...patch } : u)),
    );
  }

  async function saveActiveUnit() {
    setSavingUnit(true);
    setUnitFeedback({ status: "idle", message: "" });
    try {
      const res = await fetch("/api/admin/units", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          slug: activeUnit.slug,
          name: activeUnit.name,
          levelLabel: activeUnit.levelLabel,
          targetAudience: activeUnit.targetAudience,
          tagline: activeUnit.tagline,
          summary: activeUnit.summary,
          focus: activeUnit.focus,
          curriculumFormal: activeUnit.curriculum.formal,
          curriculumDiniyah: activeUnit.curriculum.diniyah,
          specialNote: activeUnit.specialNote ?? null,
          legalitas: activeUnit.legalitas,
        }),
      });
      const data = (await res.json()) as { error?: string };
      if (!res.ok) throw new Error(data.error ?? "Gagal menyimpan data unit.");
      setUnitFeedback({
        status: "success",
        message: `Data & legalitas unit ${activeUnit.shortName} berhasil disimpan.`,
      });
    } catch (err) {
      setUnitFeedback({
        status: "error",
        message: err instanceof Error ? err.message : "Terjadi kesalahan.",
      });
    } finally {
      setSavingUnit(false);
    }
  }

  async function saveSiteIdentity() {
    setSavingSite(true);
    setSiteFeedback({ status: "idle", message: "" });
    try {
      const res = await fetch("/api/admin/site", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          site,
          visiMisi: {
            visi,
            misi: misiText
              .split("\n")
              .map((s) => s.trim())
              .filter(Boolean),
            tujuan: tujuanText
              .split("\n")
              .map((s) => s.trim())
              .filter(Boolean),
          },
          facilities: facilitiesText
            .split("\n")
            .map((s) => s.trim())
            .filter(Boolean),
        }),
      });
      const data = (await res.json()) as { error?: string };
      if (!res.ok) throw new Error(data.error ?? "Gagal menyimpan profil situs.");
      setSiteFeedback({
        status: "success",
        message: "Identitas pondok, visi-misi, dan daftar fasilitas berhasil disimpan.",
      });
    } catch (err) {
      setSiteFeedback({
        status: "error",
        message: err instanceof Error ? err.message : "Terjadi kesalahan.",
      });
    } finally {
      setSavingSite(false);
    }
  }

  return (
    <div className="space-y-8">
      <Card reveal={false} hoverLift={false} className="space-y-5 p-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="space-y-1">
            <h2 className="font-heading text-xl font-bold text-ink">
              Unit Pendidikan &amp; Legalitas (NPSN / Akreditasi)
            </h2>
            <p className="text-sm text-muted">
              Pilih unit untuk memperbarui deskripsi, kurikulum, SK, NPSN, dan
              status verifikasi akreditasi.
            </p>
          </div>
          <div
            role="group"
            aria-label="Pilih unit pendidikan"
            className="flex flex-wrap gap-2"
          >
            {units.map((u) => (
              <button
                key={u.slug}
                type="button"
                aria-pressed={u.slug === activeUnit.slug}
                onClick={() => setSelectedSlug(u.slug)}
                className={`min-h-11 rounded-[var(--radius-control)] px-4 text-sm font-semibold transition-colors focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-primary/30 focus-visible:ring-offset-2 focus-visible:ring-offset-surface ${
                  u.slug === activeUnit.slug
                    ? "bg-primary text-white"
                    : "border border-line bg-surface text-ink hover:bg-primary-soft"
                }`}
              >
                {u.shortName}
              </button>
            ))}
          </div>
        </div>

        <div className="grid gap-4 md:grid-cols-2">
          <AdminField label="Nama Resmi Unit">
            <AdminInput
              value={activeUnit.name}
              onChange={(e) => updateActiveUnit({ name: e.target.value })}
            />
          </AdminField>
          <AdminField label="Label Jenjang">
            <AdminInput
              value={activeUnit.levelLabel}
              onChange={(e) => updateActiveUnit({ levelLabel: e.target.value })}
            />
          </AdminField>
          <AdminField label="Sasaran Calon Santri">
            <AdminInput
              value={activeUnit.targetAudience}
              onChange={(e) =>
                updateActiveUnit({ targetAudience: e.target.value })
              }
            />
          </AdminField>
          <AdminField label="SK Operasional">
            <AdminInput
              value={activeUnit.legalitas.sk ?? ""}
              onChange={(e) =>
                updateActiveUnit({
                  legalitas: {
                    ...activeUnit.legalitas,
                    sk: e.target.value || null,
                  },
                })
              }
            />
          </AdminField>
        </div>

        <AdminField label="Tagline Unit">
          <AdminInput
            value={activeUnit.tagline}
            onChange={(e) => updateActiveUnit({ tagline: e.target.value })}
          />
        </AdminField>

        <AdminField label="Ringkasan Unit">
          <AdminTextarea
            rows={2}
            value={activeUnit.summary}
            onChange={(e) => updateActiveUnit({ summary: e.target.value })}
          />
        </AdminField>

        <div className="grid gap-4 md:grid-cols-2">
          <AdminField label="NPSN (Kosongkan jika tidak ada)">
            <AdminInput
              value={activeUnit.legalitas.npsn?.value ?? ""}
              onChange={(e) =>
                updateActiveUnit({
                  legalitas: {
                    ...activeUnit.legalitas,
                    npsn: e.target.value
                      ? {
                          value: e.target.value,
                          verified:
                            activeUnit.legalitas.npsn?.verified ?? false,
                          note: activeUnit.legalitas.npsn?.note,
                        }
                      : null,
                  },
                })
              }
            />
          </AdminField>
          <div className="flex items-end pb-1">
            <label className="flex min-h-11 w-full cursor-pointer items-center gap-2.5 rounded-[var(--radius-control)] border border-line bg-cream/60 px-3.5 text-sm font-medium text-ink transition-colors focus-within:ring-4 focus-within:ring-primary/30 focus-within:ring-offset-2 focus-within:ring-offset-surface has-[:disabled]:cursor-not-allowed has-[:disabled]:opacity-60">
              <input
                type="checkbox"
                checked={Boolean(activeUnit.legalitas.npsn?.verified)}
                disabled={!activeUnit.legalitas.npsn}
                onChange={(e) => {
                  if (!activeUnit.legalitas.npsn) return;
                  updateActiveUnit({
                    legalitas: {
                      ...activeUnit.legalitas,
                      npsn: {
                        ...activeUnit.legalitas.npsn,
                        verified: e.target.checked,
                      },
                    },
                  });
                }}
                className="h-4 w-4 accent-primary"
              />
              <span>NPSN sudah terverifikasi resmi</span>
            </label>
          </div>

          <AdminField label="Status Akreditasi">
            <AdminInput
              value={activeUnit.legalitas.accreditation?.value ?? ""}
              onChange={(e) =>
                updateActiveUnit({
                  legalitas: {
                    ...activeUnit.legalitas,
                    accreditation: e.target.value
                      ? {
                          value: e.target.value,
                          verified:
                            activeUnit.legalitas.accreditation?.verified ??
                            false,
                          note: activeUnit.legalitas.accreditation?.note,
                        }
                      : null,
                  },
                })
              }
            />
          </AdminField>
          <div className="flex items-end pb-1">
            <label className="flex min-h-11 w-full cursor-pointer items-center gap-2.5 rounded-[var(--radius-control)] border border-line bg-cream/60 px-3.5 text-sm font-medium text-ink transition-colors focus-within:ring-4 focus-within:ring-primary/30 focus-within:ring-offset-2 focus-within:ring-offset-surface has-[:disabled]:cursor-not-allowed has-[:disabled]:opacity-60">
              <input
                type="checkbox"
                checked={Boolean(activeUnit.legalitas.accreditation?.verified)}
                disabled={!activeUnit.legalitas.accreditation}
                onChange={(e) => {
                  if (!activeUnit.legalitas.accreditation) return;
                  updateActiveUnit({
                    legalitas: {
                      ...activeUnit.legalitas,
                      accreditation: {
                        ...activeUnit.legalitas.accreditation,
                        verified: e.target.checked,
                      },
                    },
                  });
                }}
                className="h-4 w-4 accent-primary"
              />
              <span>Akreditasi sudah terverifikasi resmi</span>
            </label>
          </div>
        </div>

        <AdminFeedback status={unitFeedback.status} message={unitFeedback.message} />

        <div className="flex justify-end">
          <Button
            type="button"
            variant="primary"
            disabled={savingUnit}
            onClick={saveActiveUnit}
          >
            {savingUnit
              ? "Menyimpan..."
              : `Simpan Data ${activeUnit.shortName}`}
          </Button>
        </div>
      </Card>

      <Card reveal={false} hoverLift={false} className="space-y-4 p-6">
        <h2 className="font-heading text-xl font-bold text-ink">
          Identitas Lembaga, Visi-Misi &amp; Fasilitas
        </h2>
        <div className="grid gap-4 md:grid-cols-2">
          <AdminField label="Nama Pondok">
            <AdminInput
              value={site.name}
              onChange={(e) => setSite({ ...site, name: e.target.value })}
            />
          </AdminField>
          <AdminField label="NSPP Kemenag">
            <AdminInput
              value={site.nspp}
              onChange={(e) => setSite({ ...site, nspp: e.target.value })}
            />
          </AdminField>
          <AdminField label="Izin Kemenag">
            <AdminInput
              value={site.kemenagPermit}
              onChange={(e) =>
                setSite({ ...site, kemenagPermit: e.target.value })
              }
            />
          </AdminField>
          <AdminField label="Alamat Lengkap">
            <AdminInput
              value={site.address.full}
              onChange={(e) =>
                setSite({
                  ...site,
                  address: { ...site.address, full: e.target.value },
                })
              }
            />
          </AdminField>
        </div>

        <AdminField label="Visi Pondok">
          <AdminTextarea
            rows={2}
            value={visi}
            onChange={(e) => setVisi(e.target.value)}
          />
        </AdminField>

        <div className="grid gap-4 md:grid-cols-2">
          <AdminField label="Misi Pondok (1 baris = 1 poin)">
            <AdminTextarea
              rows={5}
              value={misiText}
              onChange={(e) => setMisiText(e.target.value)}
            />
          </AdminField>
          <AdminField label="Fasilitas Pondok (1 baris = 1 item)">
            <AdminTextarea
              rows={5}
              value={facilitiesText}
              onChange={(e) => setFacilitiesText(e.target.value)}
            />
          </AdminField>
        </div>

        <AdminField label="Tujuan Lembaga (1 baris = 1 poin)">
          <AdminTextarea
            rows={3}
            value={tujuanText}
            onChange={(e) => setTujuanText(e.target.value)}
          />
        </AdminField>

        <AdminFeedback status={siteFeedback.status} message={siteFeedback.message} />

        <div className="flex justify-end">
          <Button
            type="button"
            variant="primary"
            disabled={savingSite}
            onClick={saveSiteIdentity}
          >
            {savingSite ? "Menyimpan..." : "Simpan Identitas & Visi-Misi"}
          </Button>
        </div>
      </Card>
    </div>
  );
}
