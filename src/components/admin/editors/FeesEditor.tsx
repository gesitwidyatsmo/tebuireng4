"use client";

import { AlertTriangle, Plus, Trash2 } from "lucide-react";
import { useState } from "react";
import {
  AdminFeedback,
  AdminField,
  AdminInput,
  AdminTextarea,
} from "@/components/admin/AdminPrimitives";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import type { UnitSlug } from "@/data/units";
import { formatRupiah } from "@/lib/fees";
import type { FeeDataBundle } from "@/lib/repositories/content";

interface EditableFeeItem {
  label: string;
  amountSmpit: number | null;
  amountSmait: number | null;
  amountSalaf: number | null;
  note: string;
  unconfirmedUnits: UnitSlug[];
}

export function FeesEditor({ initialFees }: { initialFees: FeeDataBundle }) {
  const [biayaPendaftaran, setBiayaPendaftaran] = useState(
    initialFees.biayaPendaftaran,
  );
  const [syahriyahPerBulan, setSyahriyahPerBulan] = useState(
    initialFees.syahriyahPerBulan,
  );
  const [syahriyahNote, setSyahriyahNote] = useState(initialFees.syahriyahNote);
  const [brochureTotal, setBrochureTotal] = useState(initialFees.brochureTotal);
  const [alumni, setAlumni] = useState(initialFees.alumniInternalSmait);
  const [feeTermsText, setFeeTermsText] = useState(
    initialFees.feeTerms.join("\n"),
  );

  const [items, setItems] = useState<EditableFeeItem[]>(
    initialFees.items.map((item) => ({
      label: item.label,
      amountSmpit: item.amount.smpit ?? null,
      amountSmait: item.amount.smait ?? null,
      amountSalaf: item.amount.salaf ?? null,
      note: item.note ?? "",
      unconfirmedUnits: item.unconfirmedUnits ?? [],
    })),
  );

  const [saving, setSaving] = useState(false);
  const [warnings, setWarnings] = useState<string[]>([]);
  const [feedback, setFeedback] = useState<{
    status: "idle" | "success" | "error";
    message: string;
  }>({ status: "idle", message: "" });

  const sumSmpit = items.reduce((s, i) => s + (i.amountSmpit ?? 0), 0);
  const sumSmait = items.reduce((s, i) => s + (i.amountSmait ?? 0), 0);
  const sumSalaf = items.reduce((s, i) => s + (i.amountSalaf ?? 0), 0);

  async function handleSave() {
    setSaving(true);
    setFeedback({ status: "idle", message: "" });
    setWarnings([]);

    try {
      const feeTerms = feeTermsText
        .split("\n")
        .map((s) => s.trim())
        .filter(Boolean);

      const res = await fetch("/api/admin/fees", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          biayaPendaftaran,
          syahriyahPerBulan,
          syahriyahNote,
          brochureTotal,
          alumniInternalSmait: alumni,
          feeTerms,
          items: items.map((item) => ({
            label: item.label,
            amountSmpit: item.amountSmpit,
            amountSmait: item.amountSmait,
            amountSalaf: item.amountSalaf,
            note: item.note.trim() || null,
            unconfirmedUnits: item.unconfirmedUnits,
          })),
        }),
      });

      const data = (await res.json()) as {
        error?: string;
        warnings?: string[];
      };
      if (!res.ok) {
        throw new Error(data.error ?? "Gagal menyimpan rincian biaya.");
      }
      setWarnings(data.warnings ?? []);
      setFeedback({
        status: "success",
        message: "Rincian biaya pendidikan berhasil diperbarui.",
      });
    } catch (err) {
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
      <Card reveal={false} hoverLift={false} className="space-y-4 p-6">
        <h2 className="font-heading text-xl font-bold text-ink">
          Biaya Global &amp; Syahriyah Bulanan
        </h2>
        <div className="grid gap-4 md:grid-cols-3">
          <AdminField label="Biaya Pendaftaran (Rp)">
            <AdminInput
              type="number"
              value={biayaPendaftaran}
              onChange={(e) => setBiayaPendaftaran(Number(e.target.value) || 0)}
            />
          </AdminField>
          <AdminField label="Syahriyah / SPP per Bulan (Rp)">
            <AdminInput
              type="number"
              value={syahriyahPerBulan}
              onChange={(e) => setSyahriyahPerBulan(Number(e.target.value) || 0)}
            />
          </AdminField>
          <AdminField label="Ketentuan Alumni Internal SMAIT (Rp)">
            <AdminInput
              type="number"
              value={alumni.amount}
              onChange={(e) =>
                setAlumni({ ...alumni, amount: Number(e.target.value) || 0 })
              }
            />
          </AdminField>
        </div>

        <div className="grid gap-4 md:grid-cols-2">
          <AdminField label="Catatan Syahriyah">
            <AdminTextarea
              rows={2}
              value={syahriyahNote}
              onChange={(e) => setSyahriyahNote(e.target.value)}
            />
          </AdminField>
          <AdminField label="Catatan Alumni Internal SMAIT">
            <AdminTextarea
              rows={2}
              value={alumni.note}
              onChange={(e) => setAlumni({ ...alumni, note: e.target.value })}
            />
          </AdminField>
        </div>
      </Card>

      <Card reveal={false} hoverLift={false} className="space-y-4 p-6">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <h2 className="font-heading text-xl font-bold text-ink">
              Rincian Komponen Daftar Ulang
            </h2>
            <p className="text-sm text-muted">
              Kosongkan nominal apabila komponen tidak berlaku pada jenjang tersebut.
            </p>
          </div>
          <Button
            type="button"
            variant="secondary"
            size="sm"
            onClick={() =>
              setItems([
                ...items,
                {
                  label: "Komponen Baru",
                  amountSmpit: 0,
                  amountSmait: 0,
                  amountSalaf: 0,
                  note: "",
                  unconfirmedUnits: [],
                },
              ])
            }
          >
            <Plus className="h-4 w-4" aria-hidden="true" />
            <span>Tambah Komponen</span>
          </Button>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-[640px] border-collapse text-left text-sm">
            <thead>
              <tr className="border-b border-line bg-primary-soft/50">
                <th className="p-3 font-heading font-bold">Komponen</th>
                <th className="p-3 font-heading font-bold">SMPIT (Rp)</th>
                <th className="p-3 font-heading font-bold">SMAIT (Rp)</th>
                <th className="p-3 font-heading font-bold">Salaf (Rp)</th>
                <th className="p-3 font-heading font-bold">Aksi</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-line">
              {items.map((item, idx) => (
                <tr key={`fee-${idx}`}>
                  <td className="p-2">
                    <AdminInput
                      value={item.label}
                      onChange={(e) => {
                        const next = [...items];
                        next[idx] = { ...item, label: e.target.value };
                        setItems(next);
                      }}
                    />
                  </td>
                  <td className="p-2">
                    <AdminInput
                      type="number"
                      value={item.amountSmpit ?? ""}
                      placeholder="–"
                      onChange={(e) => {
                        const next = [...items];
                        next[idx] = {
                          ...item,
                          amountSmpit:
                            e.target.value === ""
                              ? null
                              : Number(e.target.value),
                        };
                        setItems(next);
                      }}
                    />
                  </td>
                  <td className="p-2">
                    <AdminInput
                      type="number"
                      value={item.amountSmait ?? ""}
                      placeholder="–"
                      onChange={(e) => {
                        const next = [...items];
                        next[idx] = {
                          ...item,
                          amountSmait:
                            e.target.value === ""
                              ? null
                              : Number(e.target.value),
                        };
                        setItems(next);
                      }}
                    />
                  </td>
                  <td className="p-2">
                    <AdminInput
                      type="number"
                      value={item.amountSalaf ?? ""}
                      placeholder="–"
                      onChange={(e) => {
                        const next = [...items];
                        next[idx] = {
                          ...item,
                          amountSalaf:
                            e.target.value === ""
                              ? null
                              : Number(e.target.value),
                        };
                        setItems(next);
                      }}
                    />
                  </td>
                  <td className="p-2">
                    <button
                      type="button"
                      aria-label="Hapus komponen biaya"
                      onClick={() =>
                        setItems(items.filter((_, i) => i !== idx))
                      }
                      className="inline-flex min-h-11 w-11 items-center justify-center rounded-[var(--radius-control)] border border-line text-danger hover:bg-danger/10 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-primary/30 focus-visible:ring-offset-2 focus-visible:ring-offset-surface"
                    >
                      <Trash2 className="h-4 w-4" aria-hidden="true" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
            <tfoot>
              <tr className="border-t-2 border-line bg-cream font-bold">
                <td className="p-3">Total Hitung Sistem</td>
                <td className="p-3 tabular-nums text-primary">
                  {formatRupiah(sumSmpit)}
                </td>
                <td className="p-3 tabular-nums text-primary">
                  {formatRupiah(sumSmait)}
                </td>
                <td className="p-3 tabular-nums text-primary">
                  {formatRupiah(sumSalaf)}
                </td>
                <td className="p-3" />
              </tr>
            </tfoot>
          </table>
        </div>

        <div className="grid gap-4 border-t border-line pt-4 md:grid-cols-3">
          <AdminField label="Total Tercetak Brosur SMPIT">
            <AdminInput
              type="number"
              value={brochureTotal.smpit}
              onChange={(e) =>
                setBrochureTotal({
                  ...brochureTotal,
                  smpit: Number(e.target.value) || 0,
                })
              }
            />
          </AdminField>
          <AdminField label="Total Tercetak Brosur SMAIT">
            <AdminInput
              type="number"
              value={brochureTotal.smait}
              onChange={(e) =>
                setBrochureTotal({
                  ...brochureTotal,
                  smait: Number(e.target.value) || 0,
                })
              }
            />
          </AdminField>
          <AdminField label="Total Tercetak Brosur Salaf">
            <AdminInput
              type="number"
              value={brochureTotal.salaf}
              onChange={(e) =>
                setBrochureTotal({
                  ...brochureTotal,
                  salaf: Number(e.target.value) || 0,
                })
              }
            />
          </AdminField>
        </div>
      </Card>

      <Card reveal={false} hoverLift={false} className="space-y-4 p-6">
        <AdminField
          label="Ketentuan Pembayaran (1 baris = 1 poin)"
          htmlFor="fee-terms"
        >
          <AdminTextarea
            id="fee-terms"
            rows={4}
            value={feeTermsText}
            onChange={(e) => setFeeTermsText(e.target.value)}
          />
        </AdminField>
      </Card>

      {warnings.length > 0 && (
        <div className="space-y-1 rounded-[var(--radius-control)] border border-accent bg-accent-soft p-4 text-sm text-ink">
          <div className="flex items-center gap-2 font-bold">
            <AlertTriangle className="h-4 w-4 text-accent-dark" aria-hidden="true" />
            <span>Catatan Selisih Total Brosur</span>
          </div>
          {warnings.map((w) => (
            <p key={w}>{w}</p>
          ))}
        </div>
      )}

      <AdminFeedback status={feedback.status} message={feedback.message} />

      <div className="flex justify-end">
        <Button type="button" variant="primary" disabled={saving} onClick={handleSave}>
          {saving ? "Menyimpan..." : "Simpan Rincian Biaya"}
        </Button>
      </div>
    </div>
  );
}
