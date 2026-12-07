import { ButtonLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";

export default function NotFoundPage() {
  return (
    <main className="flex flex-1 flex-col">
      <Section surface="cream" className="flex flex-1 items-center">
        <Container>
          <div className="mx-auto max-w-xl space-y-5 text-center">
            <p className="text-sm font-semibold tracking-widest text-primary uppercase">
              Halaman Tidak Ditemukan (404)
            </p>
            <h1 className="font-heading text-3xl font-extrabold tracking-tight text-ink md:text-4xl">
              Maaf, halaman yang dicari belum tersedia
            </h1>
            <p className="text-base leading-relaxed text-muted">
              Silakan kembali ke Beranda atau langsung buka halaman Biaya &amp;
              PSB 2027/2028 untuk informasi pendaftaran santri baru.
            </p>
            <div className="flex flex-col justify-center gap-3 pt-2 sm:flex-row">
              <ButtonLink href="/" variant="primary">
                Kembali ke Beranda
              </ButtonLink>
              <ButtonLink href="/psb" variant="secondary">
                Info Biaya &amp; PSB
              </ButtonLink>
            </div>
          </div>
        </Container>
      </Section>
    </main>
  );
}
