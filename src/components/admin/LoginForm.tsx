"use client";

import { useRouter } from "next/navigation";
import { Lock } from "lucide-react";
import { useState, type FormEvent } from "react";
import {
  AdminFeedback,
  AdminField,
  AdminInput,
} from "@/components/admin/AdminPrimitives";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";

export function LoginForm({ nextPath }: { nextPath: string }) {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");
    setLoading(true);

    try {
      const res = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });

      const data = (await res.json()) as { error?: string };
      if (!res.ok) {
        setError(data.error ?? "Login gagal. Periksa email dan password.");
        return;
      }

      const safeTarget = nextPath.startsWith("/admin") ? nextPath : "/admin";
      router.push(safeTarget);
      router.refresh();
    } catch {
      setError("Tidak dapat terhubung ke server.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <Card
      reveal={false}
      hoverLift={false}
      className="w-full max-w-md space-y-6 p-6 md:p-8"
    >
      <div className="space-y-3 text-center">
        <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-[var(--radius-control)] bg-primary-soft text-primary">
          <Lock className="h-5 w-5" strokeWidth={1.75} aria-hidden="true" />
        </div>
        <div className="space-y-1">
          <h1 className="font-heading text-2xl font-extrabold tracking-tight text-ink">
            Masuk Panel Admin
          </h1>
          <p className="text-sm text-muted">
            Pondok Pesantren Tebuireng 4 Al-Ishlah
          </p>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4" aria-busy={loading}>
        <AdminField label="Email Pengurus" htmlFor="admin-email">
          <AdminInput
            id="admin-email"
            type="email"
            autoComplete="email"
            autoCapitalize="none"
            spellCheck={false}
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="admin@tebuireng4.com"
          />
        </AdminField>

        <AdminField label="Password" htmlFor="admin-password">
          <AdminInput
            id="admin-password"
            type="password"
            autoComplete="current-password"
            required
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Masukkan password"
          />
        </AdminField>

        <AdminFeedback status={error ? "error" : "idle"} message={error} />

        <Button
          type="submit"
          variant="primary"
          disabled={loading}
          className="w-full"
        >
          {loading ? "Memverifikasi..." : "Masuk ke Dashboard"}
        </Button>
      </form>

      <p className="border-t border-line pt-4 text-center text-xs leading-relaxed text-muted">
        Gunakan email dan password yang diberikan Super Admin. Hubungi pengurus
        website bila lupa password.
      </p>
    </Card>
  );
}
