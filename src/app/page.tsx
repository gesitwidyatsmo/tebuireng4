export default function HomePage() {
  return (
    <main className="mx-auto flex w-full max-w-6xl flex-1 flex-col justify-center px-5 py-16 md:px-8 md:py-24">
      <div className="max-w-2xl space-y-6">
        <span className="inline-flex items-center gap-2 rounded-full bg-primary-soft px-3 py-1 text-sm font-medium text-primary">
          <span className="h-2 w-2 rounded-full bg-success" aria-hidden="true" />
          Fondasi Proyek Siap
        </span>
        <h1 className="font-heading text-[clamp(2rem,4vw,3.5rem)] leading-[1.1] font-extrabold tracking-tight text-ink">
          Pondok Pesantren Tebuireng 4 Al-Ishlah
        </h1>
        <p className="max-w-prose text-base leading-relaxed text-muted md:text-lg">
          Scaffold Next.js App Router, Tailwind CSS v4, token desain, dan
          tipografi telah terpasang. Siap melanjutkan ke pembuatan lapisan data
          dan komponen halaman.
        </p>
      </div>
    </main>
  );
}
