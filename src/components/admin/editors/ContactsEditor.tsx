"use client";

import { Plus, Trash2 } from "lucide-react";
import { useState } from "react";
import {
  AdminFeedback,
  AdminField,
  AdminInput,
} from "@/components/admin/AdminPrimitives";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import type { ContactPerson } from "@/data/contacts";
import type { SocialLink } from "@/data/site";

interface ContactsEditorProps {
  initialContacts: ContactPerson[];
  initialSocialLinks: SocialLink[];
}

export function ContactsEditor({
  initialContacts,
  initialSocialLinks,
}: ContactsEditorProps) {
  const [contacts, setContacts] = useState<ContactPerson[]>(initialContacts);
  const [socialLinks, setSocialLinks] =
    useState<SocialLink[]>(initialSocialLinks);
  const [saving, setSaving] = useState(false);
  const [feedback, setFeedback] = useState<{
    status: "idle" | "success" | "error";
    message: string;
  }>({ status: "idle", message: "" });

  function setOfficialIndex(targetIndex: number) {
    setContacts(
      contacts.map((c, idx) => ({
        ...c,
        isOfficialWebsiteWa: idx === targetIndex,
      })),
    );
  }

  async function handleSave() {
    setSaving(true);
    setFeedback({ status: "idle", message: "" });
    try {
      const res = await fetch("/api/admin/contacts", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          committeeContacts: contacts.map((c) => ({
            name: c.name,
            role: c.role,
            phoneDisplay: c.phoneDisplay,
            waNumber: c.waNumber,
            isOfficialWebsiteWa: Boolean(c.isOfficialWebsiteWa),
          })),
          socialLinks,
        }),
      });
      const data = (await res.json()) as { error?: string };
      if (!res.ok) {
        throw new Error(data.error ?? "Gagal menyimpan kontak.");
      }
      setFeedback({
        status: "success",
        message: "Kontak panitia, nomor WA utama, dan media sosial berhasil disimpan.",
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
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <h2 className="font-heading text-xl font-bold text-ink">
              Daftar Panitia &amp; Nomor WhatsApp Resmi
            </h2>
            <p className="text-sm text-muted">
              Pilih satu petugas sebagai <strong>WA Utama Website</strong> (tombol
              WhatsApp di Footer, Beranda, dan Mobile Action Bar).
            </p>
          </div>
          <Button
            type="button"
            variant="secondary"
            size="sm"
            onClick={() =>
              setContacts([
                ...contacts,
                {
                  name: "",
                  role: "Bag. Pendaftaran",
                  phoneDisplay: "08",
                  waNumber: "628",
                  isOfficialWebsiteWa: false,
                },
              ])
            }
          >
            <Plus className="h-4 w-4" aria-hidden="true" />
            <span>Tambah Petugas</span>
          </Button>
        </div>

        <div className="space-y-4">
          {contacts.map((person, idx) => (
            <div
              key={`contact-${idx}`}
              className="space-y-3 rounded-[var(--radius-control)] border border-line bg-cream/60 p-4"
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <label className="inline-flex min-h-11 cursor-pointer items-center gap-2 rounded-[var(--radius-control)] text-sm font-semibold text-primary focus-within:ring-4 focus-within:ring-primary/30 focus-within:ring-offset-2 focus-within:ring-offset-cream">
                  <input
                    type="radio"
                    name="official-wa"
                    checked={Boolean(person.isOfficialWebsiteWa)}
                    onChange={() => setOfficialIndex(idx)}
                    className="h-4 w-4 accent-primary"
                  />
                  <span>Jadikan WhatsApp Utama Website</span>
                </label>

                {contacts.length > 1 && (
                  <button
                    type="button"
                    onClick={() =>
                      setContacts(contacts.filter((_, i) => i !== idx))
                    }
                    className="inline-flex min-h-11 items-center gap-1 rounded-[var(--radius-control)] px-2 text-xs font-semibold text-danger hover:underline focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-primary/30"
                  >
                    <Trash2 className="h-4 w-4" aria-hidden="true" />
                    <span>Hapus</span>
                  </button>
                )}
              </div>

              <div className="grid gap-3 md:grid-cols-2 lg:grid-cols-4">
                <AdminField label="Nama Petugas">
                  <AdminInput
                    value={person.name}
                    onChange={(e) => {
                      const next = [...contacts];
                      next[idx] = { ...person, name: e.target.value };
                      setContacts(next);
                    }}
                  />
                </AdminField>
                <AdminField label="Jabatan / Peran">
                  <AdminInput
                    value={person.role}
                    onChange={(e) => {
                      const next = [...contacts];
                      next[idx] = { ...person, role: e.target.value };
                      setContacts(next);
                    }}
                  />
                </AdminField>
                <AdminField label="Nomor Tampil (08xx-...)">
                  <AdminInput
                    value={person.phoneDisplay}
                    onChange={(e) => {
                      const next = [...contacts];
                      next[idx] = { ...person, phoneDisplay: e.target.value };
                      setContacts(next);
                    }}
                  />
                </AdminField>
                <AdminField label="Nomor WA Link (628...)">
                  <AdminInput
                    value={person.waNumber}
                    onChange={(e) => {
                      const next = [...contacts];
                      next[idx] = { ...person, waNumber: e.target.value };
                      setContacts(next);
                    }}
                  />
                </AdminField>
              </div>
            </div>
          ))}
        </div>
      </Card>

      <Card reveal={false} hoverLift={false} className="space-y-4 p-6">
        <h2 className="font-heading text-xl font-bold text-ink">
          Akun Media Sosial
        </h2>
        <div className="space-y-3">
          {socialLinks.map((social, idx) => (
            <div
              key={social.platform}
              className="grid items-end gap-3 rounded-[var(--radius-control)] border border-line bg-cream/60 p-3 md:grid-cols-[120px_1fr_1.5fr_160px]"
            >
              <p className="pb-2.5 font-heading font-bold text-ink">
                {social.platform}
              </p>
              <AdminField label="Handle">
                <AdminInput
                  value={social.handle}
                  onChange={(e) => {
                    const next = [...socialLinks];
                    next[idx] = { ...social, handle: e.target.value };
                    setSocialLinks(next);
                  }}
                />
              </AdminField>
              <AdminField label="URL">
                <AdminInput
                  value={social.url}
                  onChange={(e) => {
                    const next = [...socialLinks];
                    next[idx] = { ...social, url: e.target.value };
                    setSocialLinks(next);
                  }}
                />
              </AdminField>
              <label className="flex min-h-11 cursor-pointer items-center gap-2 rounded-[var(--radius-control)] text-sm font-medium text-ink focus-within:ring-4 focus-within:ring-primary/30 focus-within:ring-offset-2 focus-within:ring-offset-cream">
                <input
                  type="checkbox"
                  checked={social.verified}
                  onChange={(e) => {
                    const next = [...socialLinks];
                    next[idx] = { ...social, verified: e.target.checked };
                    setSocialLinks(next);
                  }}
                  className="h-4 w-4 accent-primary"
                />
                <span>Terverifikasi</span>
              </label>
            </div>
          ))}
        </div>
      </Card>

      <AdminFeedback status={feedback.status} message={feedback.message} />

      <div className="flex justify-end">
        <Button type="button" variant="primary" disabled={saving} onClick={handleSave}>
          {saving ? "Menyimpan..." : "Simpan Kontak & Media Sosial"}
        </Button>
      </div>
    </div>
  );
}
