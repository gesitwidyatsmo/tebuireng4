"use client";

import { Plus, Trash2 } from "lucide-react";
import { useState } from "react";
import {
  AdminFeedback,
  AdminField,
  AdminInput,
  AdminSelect,
  AdminTextarea,
} from "@/components/admin/AdminPrimitives";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import type { Gelombang, PsbStep, RequirementItem } from "@/data/ppdb";
import type { PsbDataBundle } from "@/lib/repositories/content";

export function PsbEditor({ initialPsb }: { initialPsb: PsbDataBundle }) {
  const [academicYear, setAcademicYear] = useState(initialPsb.academicYear);
  const [portalUrl, setPortalUrl] = useState(initialPsb.portalUrl);
  const [formUrl, setFormUrl] = useState(initialPsb.formUrl);
  const [statusUrl, setStatusUrl] = useState(initialPsb.statusUrl);
  const [paymentInfo, setPaymentInfo] = useState(initialPsb.paymentInfo);
  const [offline, setOffline] = useState(initialPsb.offlineRegistration);
  const [transfer, setTransfer] = useState(initialPsb.transferStudentInfo);
  const [waves, setWaves] = useState<Gelombang[]>(initialPsb.waves);
  const [requirements, setRequirements] = useState<RequirementItem[]>(
    initialPsb.requirements,
  );
  const [steps, setSteps] = useState<PsbStep[]>(initialPsb.steps);

  const [saving, setSaving] = useState(false);
  const [feedback, setFeedback] = useState<{
    status: "idle" | "success" | "error";
    message: string;
  }>({ status: "idle", message: "" });

  function addWave() {
    const nextNumber = waves.length + 1;
    setWaves([
      ...waves,
      {
        id: `gelombang-${nextNumber}` as Gelombang["id"],
        nama: `Gelombang ${nextNumber}`,
        daftarMulai: "2027-06-01",
        daftarSelesai: "2027-06-30",
        tes: "2027-07-01",
        pengumuman: "2027-07-02",
        daftarUlang: null,
      },
    ]);
  }

  async function handleSave() {
    setSaving(true);
    setFeedback({ status: "idle", message: "" });
    try {
      const res = await fetch("/api/admin/psb", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          academicYear,
          portalUrl,
          formUrl,
          statusUrl,
          paymentInfo,
          offlineRegistration: offline,
          transferStudentInfo: transfer,
          requirements,
          steps: steps.map((s, idx) => ({ ...s, stepNumber: idx + 1 })),
          waves,
        }),
      });
      const data = (await res.json()) as { error?: string };
      if (!res.ok) {
        throw new Error(data.error ?? "Gagal menyimpan data PSB.");
      }
      setFeedback({
        status: "success",
        message: "Jadwal, rekening, syarat, dan alur PSB berhasil diperbarui.",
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
          Tahun Ajaran &amp; URL Portal Pendaftaran
        </h2>
        <div className="grid gap-4 md:grid-cols-2">
          <AdminField label="Tahun Ajaran" htmlFor="psb-year">
            <AdminInput
              id="psb-year"
              value={academicYear}
              onChange={(e) => setAcademicYear(e.target.value)}
            />
          </AdminField>
          <AdminField label="URL Portal Utama" htmlFor="psb-portal">
            <AdminInput
              id="psb-portal"
              value={portalUrl}
              onChange={(e) => setPortalUrl(e.target.value)}
            />
          </AdminField>
          <AdminField label="URL Formulir Daftar" htmlFor="psb-form">
            <AdminInput
              id="psb-form"
              value={formUrl}
              onChange={(e) => setFormUrl(e.target.value)}
            />
          </AdminField>
          <AdminField label="URL Cek Status" htmlFor="psb-status">
            <AdminInput
              id="psb-status"
              value={statusUrl}
              onChange={(e) => setStatusUrl(e.target.value)}
            />
          </AdminField>
        </div>
      </Card>

      <Card reveal={false} hoverLift={false} className="space-y-4 p-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h2 className="font-heading text-xl font-bold text-ink">
            Jadwal Gelombang PSB
          </h2>
          <Button type="button" variant="secondary" size="sm" onClick={addWave}>
            <Plus className="h-4 w-4" aria-hidden="true" />
            <span>Tambah Gelombang</span>
          </Button>
        </div>

        <div className="space-y-4">
          {waves.map((wave, idx) => (
            <div
              key={`${wave.id}-${idx}`}
              className="space-y-3 rounded-[var(--radius-control)] border border-line bg-cream/60 p-4"
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="font-heading text-base font-bold text-primary">
                  {wave.nama}
                </span>
                {waves.length > 1 && (
                  <button
                    type="button"
                    onClick={() => setWaves(waves.filter((_, i) => i !== idx))}
                    className="inline-flex min-h-11 items-center gap-1 rounded-[var(--radius-control)] px-2 text-xs font-semibold text-danger hover:underline focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-primary/30"
                  >
                    <Trash2 className="h-4 w-4" aria-hidden="true" />
                    <span>Hapus</span>
                  </button>
                )}
              </div>

              <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                <AdminField label="Nama Gelombang">
                  <AdminInput
                    value={wave.nama}
                    onChange={(e) => {
                      const next = [...waves];
                      next[idx] = { ...wave, nama: e.target.value };
                      setWaves(next);
                    }}
                  />
                </AdminField>
                <AdminField label="Mulai Daftar (ISO)">
                  <AdminInput
                    type="date"
                    value={wave.daftarMulai}
                    onChange={(e) => {
                      const next = [...waves];
                      next[idx] = { ...wave, daftarMulai: e.target.value };
                      setWaves(next);
                    }}
                  />
                </AdminField>
                <AdminField label="Selesai Daftar (ISO)">
                  <AdminInput
                    type="date"
                    value={wave.daftarSelesai}
                    onChange={(e) => {
                      const next = [...waves];
                      next[idx] = { ...wave, daftarSelesai: e.target.value };
                      setWaves(next);
                    }}
                  />
                </AdminField>
                <AdminField label="Tanggal Tes Masuk">
                  <AdminInput
                    type="date"
                    value={wave.tes}
                    onChange={(e) => {
                      const next = [...waves];
                      next[idx] = { ...wave, tes: e.target.value };
                      setWaves(next);
                    }}
                  />
                </AdminField>
                <AdminField label="Tanggal Pengumuman">
                  <AdminInput
                    type="date"
                    value={wave.pengumuman}
                    onChange={(e) => {
                      const next = [...waves];
                      next[idx] = { ...wave, pengumuman: e.target.value };
                      setWaves(next);
                    }}
                  />
                </AdminField>
                <AdminField label="Daftar Ulang">
                  <div className="flex items-center gap-2">
                    <AdminInput
                      type="date"
                      aria-label="Tanggal mulai daftar ulang"
                      value={wave.daftarUlang?.mulai ?? ""}
                      onChange={(e) => {
                        const next = [...waves];
                        const mulai = e.target.value;
                        next[idx] = {
                          ...wave,
                          daftarUlang: mulai
                            ? {
                                mulai,
                                selesai: wave.daftarUlang?.selesai || mulai,
                              }
                            : null,
                        };
                        setWaves(next);
                      }}
                    />
                    <AdminInput
                      type="date"
                      aria-label="Tanggal selesai daftar ulang"
                      value={wave.daftarUlang?.selesai ?? ""}
                      onChange={(e) => {
                        const next = [...waves];
                        const selesai = e.target.value;
                        next[idx] = {
                          ...wave,
                          daftarUlang:
                            wave.daftarUlang && selesai
                              ? { ...wave.daftarUlang, selesai }
                              : null,
                        };
                        setWaves(next);
                      }}
                    />
                  </div>
                </AdminField>
              </div>
            </div>
          ))}
        </div>
      </Card>

      <Card reveal={false} hoverLift={false} className="space-y-4 p-6">
        <h2 className="font-heading text-xl font-bold text-ink">
          Rekening Pembayaran &amp; Konfirmasi Transfer
        </h2>
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          <AdminField label="Biaya Pendaftaran (Rp)">
            <AdminInput
              type="number"
              value={paymentInfo.registrationFee}
              onChange={(e) =>
                setPaymentInfo({
                  ...paymentInfo,
                  registrationFee: Number(e.target.value) || 0,
                })
              }
            />
          </AdminField>
          <AdminField label="Nama Bank">
            <AdminInput
              value={paymentInfo.bank}
              onChange={(e) =>
                setPaymentInfo({ ...paymentInfo, bank: e.target.value })
              }
            />
          </AdminField>
          <AdminField label="Nomor Rekening">
            <AdminInput
              value={paymentInfo.accountNumber}
              onChange={(e) =>
                setPaymentInfo({ ...paymentInfo, accountNumber: e.target.value })
              }
            />
          </AdminField>
          <AdminField label="Atas Nama">
            <AdminInput
              value={paymentInfo.accountHolder}
              onChange={(e) =>
                setPaymentInfo({ ...paymentInfo, accountHolder: e.target.value })
              }
            />
          </AdminField>
          <AdminField label="Petugas Konfirmasi">
            <AdminInput
              value={paymentInfo.confirmationName}
              onChange={(e) =>
                setPaymentInfo({
                  ...paymentInfo,
                  confirmationName: e.target.value,
                })
              }
            />
          </AdminField>
          <AdminField label="No. HP Tampil & WA (628...)">
            <div className="grid grid-cols-2 gap-2">
              <AdminInput
                aria-label="Nomor HP tampil di website"
                value={paymentInfo.confirmationPhone}
                onChange={(e) =>
                  setPaymentInfo({
                    ...paymentInfo,
                    confirmationPhone: e.target.value,
                  })
                }
              />
              <AdminInput
                aria-label="Nomor WhatsApp konfirmasi transfer"
                value={paymentInfo.confirmationWaNumber}
                onChange={(e) =>
                  setPaymentInfo({
                    ...paymentInfo,
                    confirmationWaNumber: e.target.value,
                  })
                }
              />
            </div>
          </AdminField>
        </div>
      </Card>

      <Card reveal={false} hoverLift={false} className="space-y-4 p-6">
        <h2 className="font-heading text-xl font-bold text-ink">
          Layanan Pendaftaran Offline &amp; Santri Pindahan
        </h2>
        <div className="grid gap-4 md:grid-cols-2">
          <AdminField label="Hari Layanan Offline">
            <AdminInput
              value={offline.days}
              onChange={(e) => setOffline({ ...offline, days: e.target.value })}
            />
          </AdminField>
          <AdminField label="Jam Layanan Offline">
            <AdminInput
              value={offline.hours}
              onChange={(e) => setOffline({ ...offline, hours: e.target.value })}
            />
          </AdminField>
          <AdminField label="Lokasi Layanan">
            <AdminInput
              value={offline.location}
              onChange={(e) =>
                setOffline({ ...offline, location: e.target.value })
              }
            />
          </AdminField>
          <AdminField label="Alamat Sekretariat">
            <AdminInput
              value={offline.secretariat}
              onChange={(e) =>
                setOffline({ ...offline, secretariat: e.target.value })
              }
            />
          </AdminField>
        </div>
        <AdminField label="Catatan Kunjungan Offline">
          <AdminInput
            value={offline.note}
            onChange={(e) => setOffline({ ...offline, note: e.target.value })}
          />
        </AdminField>
        <AdminField label="Instruksi Santri Pindahan">
          <AdminTextarea
            rows={2}
            value={transfer.instruction}
            onChange={(e) =>
              setTransfer({ ...transfer, instruction: e.target.value })
            }
          />
        </AdminField>
      </Card>

      <Card reveal={false} hoverLift={false} className="space-y-4 p-6">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="font-heading text-xl font-bold text-ink">
            Checklist Syarat Berkas ({requirements.length} item)
          </h2>
          <Button
            type="button"
            variant="secondary"
            size="sm"
            onClick={() =>
              setRequirements([
                ...requirements,
                { label: "", category: "dokumen" },
              ])
            }
          >
            <Plus className="h-4 w-4" aria-hidden="true" />
            <span>Tambah Syarat</span>
          </Button>
        </div>

        <div className="space-y-2.5">
          {requirements.map((item, idx) => (
            <div
              key={`req-${idx}`}
              className="grid gap-2 sm:grid-cols-[1fr_140px_44px]"
            >
              <AdminInput
                value={item.label}
                placeholder="Nama berkas / syarat"
                onChange={(e) => {
                  const next = [...requirements];
                  next[idx] = { ...item, label: e.target.value };
                  setRequirements(next);
                }}
              />
              <AdminSelect
                value={item.category}
                onChange={(e) => {
                  const next = [...requirements];
                  next[idx] = {
                    ...item,
                    category: e.target.value as "dokumen" | "portal",
                  };
                  setRequirements(next);
                }}
              >
                <option value="dokumen">Berkas Fisik</option>
                <option value="portal">Portal Online</option>
              </AdminSelect>
              <button
                type="button"
                aria-label="Hapus syarat"
                onClick={() =>
                  setRequirements(requirements.filter((_, i) => i !== idx))
                }
                className="inline-flex min-h-11 w-11 items-center justify-center rounded-[var(--radius-control)] border border-line text-danger hover:bg-danger/10 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-primary/30 focus-visible:ring-offset-2 focus-visible:ring-offset-surface"
              >
                <Trash2 className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          ))}
        </div>
      </Card>

      <Card reveal={false} hoverLift={false} className="space-y-4 p-6">
        <h2 className="font-heading text-xl font-bold text-ink">
          Alur Pendaftaran (Langkah 1–{steps.length})
        </h2>
        <div className="space-y-3">
          {steps.map((step, idx) => (
            <div
              key={`step-${idx}`}
              className="grid gap-3 rounded-[var(--radius-control)] border border-line bg-cream/60 p-3 md:grid-cols-[220px_1fr]"
            >
              <AdminField label={`Judul Langkah ${idx + 1}`}>
                <AdminInput
                  value={step.title}
                  onChange={(e) => {
                    const next = [...steps];
                    next[idx] = { ...step, title: e.target.value };
                    setSteps(next);
                  }}
                />
              </AdminField>
              <AdminField label="Keterangan">
                <AdminInput
                  value={step.description}
                  onChange={(e) => {
                    const next = [...steps];
                    next[idx] = { ...step, description: e.target.value };
                    setSteps(next);
                  }}
                />
              </AdminField>
            </div>
          ))}
        </div>
      </Card>

      <AdminFeedback status={feedback.status} message={feedback.message} />

      <div className="flex justify-end">
        <Button type="button" variant="primary" disabled={saving} onClick={handleSave}>
          {saving ? "Menyimpan..." : "Simpan Pengaturan PSB"}
        </Button>
      </div>
    </div>
  );
}
