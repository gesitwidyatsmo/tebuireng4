"use client";

import { useState, type FormEvent } from "react";
import {
  AdminFeedback,
  AdminField,
  AdminInput,
  AdminSelect,
} from "@/components/admin/AdminPrimitives";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import type { AdminRole } from "@/db/schema";

export interface AdminUserItem {
  id: string;
  name: string;
  email: string;
  role: AdminRole;
  isActive: boolean;
}

export function UsersEditor({
  initialUsers,
  currentUserId,
}: {
  initialUsers: AdminUserItem[];
  currentUserId: string;
}) {
  const [users, setUsers] = useState<AdminUserItem[]>(initialUsers);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState<AdminRole>("admin_humas");
  const [saving, setSaving] = useState(false);
  const [feedback, setFeedback] = useState<{
    status: "idle" | "success" | "error";
    message: string;
  }>({ status: "idle", message: "" });

  async function refreshUsers() {
    const res = await fetch("/api/admin/users");
    if (!res.ok) return;
    const data = (await res.json()) as { users: AdminUserItem[] };
    setUsers(data.users);
  }

  async function handleCreate(e: FormEvent) {
    e.preventDefault();
    setSaving(true);
    setFeedback({ status: "idle", message: "" });
    try {
      const res = await fetch("/api/admin/users", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, password, role }),
      });
      const data = (await res.json()) as { error?: string };
      if (!res.ok) throw new Error(data.error ?? "Gagal menambah admin.");
      setName("");
      setEmail("");
      setPassword("");
      await refreshUsers();
      setFeedback({
        status: "success",
        message: "Akun admin baru berhasil dibuat.",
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

  async function updateUser(id: string, patch: Partial<AdminUserItem>) {
    try {
      const res = await fetch("/api/admin/users", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id, ...patch }),
      });
      const data = (await res.json()) as { error?: string };
      if (!res.ok) throw new Error(data.error ?? "Gagal memperbarui akun.");
      await refreshUsers();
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
        <h2 className="font-heading text-xl font-bold text-ink">
          Tambah Akun Pengelola Admin
        </h2>
        <form onSubmit={handleCreate} className="space-y-4">
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            <AdminField label="Nama Lengkap">
              <AdminInput
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Nama pengurus"
              />
            </AdminField>
            <AdminField label="Email">
              <AdminInput
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="humas@tebuireng4.com"
              />
            </AdminField>
            <AdminField label="Password Awal (min. 8 karakter)">
              <AdminInput
                type="password"
                minLength={8}
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
            </AdminField>
            <AdminField label="Role Akses">
              <AdminSelect
                value={role}
                onChange={(e) => setRole(e.target.value as AdminRole)}
              >
                <option value="super_admin">Super Admin</option>
                <option value="admin_psb">Admin PSB</option>
                <option value="admin_humas">Admin Humas</option>
              </AdminSelect>
            </AdminField>
          </div>

          <AdminFeedback status={feedback.status} message={feedback.message} />

          <div className="flex justify-end">
            <Button type="submit" variant="primary" disabled={saving}>
              {saving ? "Menambahkan..." : "Buat Akun Admin"}
            </Button>
          </div>
        </form>
      </Card>

      <Card reveal={false} hoverLift={false} className="space-y-4 p-6">
        <h2 className="font-heading text-xl font-bold text-ink">
          Daftar Akun Admin ({users.length})
        </h2>
        <div className="divide-y divide-line">
          {users.map((user) => (
            <div
              key={user.id}
              className="flex flex-col justify-between gap-3 py-3.5 sm:flex-row sm:items-center"
            >
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <p className="font-heading font-bold text-ink">{user.name}</p>
                  <Badge variant={user.isActive ? "primary-soft" : "neutral"}>
                    {user.isActive ? "Aktif" : "Nonaktif"}
                  </Badge>
                </div>
                <p className="text-sm text-muted">{user.email}</p>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <AdminSelect
                  aria-label={`Role untuk ${user.email}`}
                  value={user.role}
                  disabled={user.id === currentUserId}
                  onChange={(e) =>
                    updateUser(user.id, { role: e.target.value as AdminRole })
                  }
                  className="w-40"
                >
                  <option value="super_admin">Super Admin</option>
                  <option value="admin_psb">Admin PSB</option>
                  <option value="admin_humas">Admin Humas</option>
                </AdminSelect>

                {user.id !== currentUserId && (
                  <Button
                    type="button"
                    variant="secondary"
                    size="sm"
                    onClick={() =>
                      updateUser(user.id, { isActive: !user.isActive })
                    }
                  >
                    {user.isActive ? "Nonaktifkan" : "Aktifkan"}
                  </Button>
                )}
              </div>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
}
