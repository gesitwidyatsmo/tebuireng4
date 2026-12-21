import Link from "next/link";
import { redirect } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { LoginForm } from "@/components/admin/LoginForm";
import { BrandMark } from "@/components/shared/BrandMark";
import { getCurrentAdminSession } from "@/lib/auth/session";
import { isDatabaseConfigured } from "@/db";

export const dynamic = "force-dynamic";

export default async function AdminLoginPage({
  searchParams,
}: {
  searchParams: Promise<{ next?: string }>;
}) {
  if (isDatabaseConfigured()) {
    try {
      const session = await getCurrentAdminSession();
      if (session) {
        redirect("/admin");
      }
    } catch {
      // Abaikan jika sesi DB belum siap; tampilkan form login.
    }
  }

  const params = await searchParams;
  const nextPath = params.next ?? "/admin";

  return (
    <main className="relative isolate flex min-h-screen flex-col items-center justify-center overflow-hidden bg-cream px-5 py-12">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10"
      >
        <div className="absolute -top-24 -left-24 h-72 w-72 rounded-full bg-primary/10 blur-3xl" />
        <div className="absolute -right-16 -bottom-24 h-80 w-80 rounded-full bg-accent/15 blur-3xl" />
      </div>

      <div className="relative z-10 flex w-full max-w-md flex-col items-center">
        <div className="mb-6 flex flex-col items-center gap-2">
          <BrandMark />
          <p className="text-xs font-semibold tracking-wider text-muted uppercase">
            Portal Pengelola Website
          </p>
        </div>

        <LoginForm nextPath={nextPath} />

        <Link
          href="/"
          className="mt-6 inline-flex min-h-11 items-center gap-2 rounded-[var(--radius-control)] px-3.5 text-sm font-semibold text-primary transition-colors hover:bg-primary-soft focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-primary/30"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          <span>Kembali ke Website Utama</span>
        </Link>

        <p className="mt-4 max-w-sm text-center text-xs leading-relaxed text-muted">
          Khusus pengurus Pondok Pesantren Tebuireng 4 Al-Ishlah, Kuala Gading,
          Batang Cenaku, Indragiri Hulu, Riau.
        </p>
      </div>
    </main>
  );
}
