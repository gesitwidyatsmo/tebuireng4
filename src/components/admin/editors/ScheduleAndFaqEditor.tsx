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
import type { FaqItem } from "@/data/faq";
import type { DailyActivity } from "@/data/schedule";
import type { ScheduleBundle } from "@/lib/repositories/content";

interface ScheduleAndFaqEditorProps {
  initialSchedule: ScheduleBundle;
  initialFaq: FaqItem[];
}

export function ScheduleAndFaqEditor({
  initialSchedule,
  initialFaq,
}: ScheduleAndFaqEditorProps) {
  const [daily, setDaily] = useState<DailyActivity[]>(initialSchedule.daily);
  const [weeklyText, setWeeklyText] = useState(
    initialSchedule.weekly.join("\n"),
  );
  const [annualText, setAnnualText] = useState(
    initialSchedule.annual.join("\n"),
  );
  const [faq, setFaq] = useState<FaqItem[]>(initialFaq);

  const [savingSched, setSavingSched] = useState(false);
  const [schedFeedback, setSchedFeedback] = useState<{
    status: "idle" | "success" | "error";
    message: string;
  }>({ status: "idle", message: "" });

  const [savingFaq, setSavingFaq] = useState(false);
  const [faqFeedback, setFaqFeedback] = useState<{
    status: "idle" | "success" | "error";
    message: string;
  }>({ status: "idle", message: "" });

  async function saveSchedule() {
    setSavingSched(true);
    setSchedFeedback({ status: "idle", message: "" });
    try {
      const res = await fetch("/api/admin/schedule", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          daily,
          weekly: weeklyText
            .split("\n")
            .map((s) => s.trim())
            .filter(Boolean),
          annual: annualText
            .split("\n")
            .map((s) => s.trim())
            .filter(Boolean),
        }),
      });
      const data = (await res.json()) as { error?: string };
      if (!res.ok) throw new Error(data.error ?? "Gagal menyimpan jadwal.");
      setSchedFeedback({
        status: "success",
        message: "Jadwal harian, mingguan, dan tahunan berhasil diperbarui.",
      });
    } catch (err) {
      setSchedFeedback({
        status: "error",
        message: err instanceof Error ? err.message : "Terjadi kesalahan.",
      });
    } finally {
      setSavingSched(false);
    }
  }

  async function saveFaq() {
    setSavingFaq(true);
    setFaqFeedback({ status: "idle", message: "" });
    try {
      const res = await fetch("/api/admin/faq", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ items: faq }),
      });
      const data = (await res.json()) as { error?: string };
      if (!res.ok) throw new Error(data.error ?? "Gagal menyimpan FAQ.");
      setFaqFeedback({
        status: "success",
        message: "Daftar FAQ berhasil diperbarui.",
      });
    } catch (err) {
      setFaqFeedback({
        status: "error",
        message: err instanceof Error ? err.message : "Terjadi kesalahan.",
      });
    } finally {
      setSavingFaq(false);
    }
  }

  return (
    <div className="space-y-8">
      <Card reveal={false} hoverLift={false} className="space-y-4 p-6">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <h2 className="font-heading text-xl font-bold text-ink">
              Jadwal Harian Santri ({daily.length} slot)
            </h2>
            <p className="text-sm text-muted">
              Centang <strong>Ringkas Beranda</strong> untuk slot yang tampil
              awal di Beranda.
            </p>
          </div>
          <Button
            type="button"
            variant="secondary"
            size="sm"
            onClick={() =>
              setDaily([
                ...daily,
                { time: "00.00–00.00", activity: "", isHighlight: false },
              ])
            }
          >
            <Plus className="h-4 w-4" aria-hidden="true" />
            <span>Tambah Slot</span>
          </Button>
        </div>

        <div className="space-y-2.5">
          {daily.map((item, idx) => (
            <div
              key={`daily-${idx}`}
              className="grid items-center gap-2 sm:grid-cols-[140px_1fr_140px_44px]"
            >
              <AdminInput
                value={item.time}
                onChange={(e) => {
                  const next = [...daily];
                  next[idx] = { ...item, time: e.target.value };
                  setDaily(next);
                }}
              />
              <AdminInput
                value={item.activity}
                onChange={(e) => {
                  const next = [...daily];
                  next[idx] = { ...item, activity: e.target.value };
                  setDaily(next);
                }}
              />
              <label className="flex min-h-11 cursor-pointer items-center gap-2 rounded-[var(--radius-control)] border border-line bg-cream/60 px-3 text-xs font-medium text-ink transition-colors focus-within:ring-4 focus-within:ring-primary/30 focus-within:ring-offset-2 focus-within:ring-offset-surface">
                <input
                  type="checkbox"
                  checked={Boolean(item.isHighlight)}
                  onChange={(e) => {
                    const next = [...daily];
                    next[idx] = { ...item, isHighlight: e.target.checked };
                    setDaily(next);
                  }}
                  className="h-4 w-4 accent-primary"
                />
                <span>Ringkas Beranda</span>
              </label>
              <button
                type="button"
                aria-label="Hapus slot jadwal"
                onClick={() => setDaily(daily.filter((_, i) => i !== idx))}
                className="inline-flex min-h-11 w-11 items-center justify-center rounded-[var(--radius-control)] border border-line text-danger hover:bg-danger/10 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-primary/30 focus-visible:ring-offset-2 focus-visible:ring-offset-surface"
              >
                <Trash2 className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          ))}
        </div>

        <div className="grid gap-4 md:grid-cols-2">
          <AdminField label="Kegiatan Mingguan & Bulanan (1 baris = 1 item)">
            <AdminTextarea
              rows={5}
              value={weeklyText}
              onChange={(e) => setWeeklyText(e.target.value)}
            />
          </AdminField>
          <AdminField label="Agenda Tahunan (1 baris = 1 item)">
            <AdminTextarea
              rows={5}
              value={annualText}
              onChange={(e) => setAnnualText(e.target.value)}
            />
          </AdminField>
        </div>

        <AdminFeedback
          status={schedFeedback.status}
          message={schedFeedback.message}
        />

        <div className="flex justify-end">
          <Button
            type="button"
            variant="primary"
            disabled={savingSched}
            onClick={saveSchedule}
          >
            {savingSched ? "Menyimpan..." : "Simpan Jadwal Kepesantrenan"}
          </Button>
        </div>
      </Card>

      <Card reveal={false} hoverLift={false} className="space-y-4 p-6">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="font-heading text-xl font-bold text-ink">
            Pertanyaan Umum &amp; FAQ PSB ({faq.length})
          </h2>
          <Button
            type="button"
            variant="secondary"
            size="sm"
            onClick={() =>
              setFaq([...faq, { question: "", answer: "", scope: "umum" }])
            }
          >
            <Plus className="h-4 w-4" aria-hidden="true" />
            <span>Tambah FAQ</span>
          </Button>
        </div>

        <div className="space-y-4">
          {faq.map((item, idx) => (
            <div
              key={`faq-${idx}`}
              className="space-y-3 rounded-[var(--radius-control)] border border-line bg-cream/60 p-4"
            >
              <div className="grid gap-3 sm:grid-cols-[1fr_180px_44px]">
                <AdminInput
                  value={item.question}
                  placeholder="Pertanyaan"
                  onChange={(e) => {
                    const next = [...faq];
                    next[idx] = { ...item, question: e.target.value };
                    setFaq(next);
                  }}
                />
                <AdminSelect
                  value={item.scope}
                  onChange={(e) => {
                    const next = [...faq];
                    next[idx] = {
                      ...item,
                      scope: e.target.value as "umum" | "psb",
                    };
                    setFaq(next);
                  }}
                >
                  <option value="umum">Umum (Beranda + PSB)</option>
                  <option value="psb">Khusus /psb</option>
                </AdminSelect>
                <button
                  type="button"
                  aria-label="Hapus FAQ"
                  onClick={() => setFaq(faq.filter((_, i) => i !== idx))}
                  className="inline-flex min-h-11 w-11 items-center justify-center rounded-[var(--radius-control)] border border-line text-danger hover:bg-danger/10 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-primary/30 focus-visible:ring-offset-2 focus-visible:ring-offset-surface"
                >
                  <Trash2 className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
              <AdminTextarea
                rows={2}
                value={item.answer}
                placeholder="Jawaban"
                onChange={(e) => {
                  const next = [...faq];
                  next[idx] = { ...item, answer: e.target.value };
                  setFaq(next);
                }}
              />
            </div>
          ))}
        </div>

        <AdminFeedback status={faqFeedback.status} message={faqFeedback.message} />

        <div className="flex justify-end">
          <Button
            type="button"
            variant="primary"
            disabled={savingFaq}
            onClick={saveFaq}
          >
            {savingFaq ? "Menyimpan..." : "Simpan Daftar FAQ"}
          </Button>
        </div>
      </Card>
    </div>
  );
}
