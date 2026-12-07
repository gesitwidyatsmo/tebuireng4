# 01 — Design System

**Karakter:** *Islami yang modern, tenang, hangat, terpercaya.* Bukan ramai. Foto asli adalah pahlawan visual; ornamen hanya bumbu.
**Komposisi warna 60-30-10:** 60% krem/putih · 30% hijau · 10% emas.

## 1. Warna

| Token | HEX | Penggunaan |
|---|---|---|
| `primary` | `#0B5D4B` | Heading aksen, link, ikon, section gelap |
| `primary-dark` | `#063B30` | Footer, hover, latar CTA penutup |
| `primary-soft` | `#E3F0EB` | Latar badge/kartu sorotan |
| `accent` | `#D4A72C` | **Tombol CTA primer** (teks `ink`), garis aksen, ornamen |
| `accent-dark` | `#B88A16` | Hover CTA |
| `accent-soft` | `#FBF3DC` | Latar info/catatan biaya |
| `cream` | `#FAF7F0` | Latar halaman |
| `surface` | `#FFFFFF` | Kartu, form |
| `ink` | `#1C2421` | Teks utama |
| `muted` | `#5B6661` | Teks sekunder |
| `line` | `#E6E0D3` | Border, divider |
| `success` / `danger` / `warning` | `#1E8E5A` / `#C0392B` / `#E08E0B` | Status |

**Aturan kontras**
- ✅ `ink` di atas `accent` (≈8:1) · ✅ putih di atas `primary` (≈7.6:1) · ✅ `primary` di atas `cream`.
- ❌ Putih di atas `accent` · ❌ `accent` sebagai warna teks di atas putih/krem (gagal AA) — pakai `accent-dark` hanya untuk teks besar/dekoratif.
- Section gelap: latar `primary-dark`, teks putih, aksen emas.

### Token Tailwind v4 (`src/app/globals.css`)
```css
@import "tailwindcss";

@theme {
  --color-primary: #0B5D4B;
  --color-primary-dark: #063B30;
  --color-primary-soft: #E3F0EB;
  --color-accent: #D4A72C;
  --color-accent-dark: #B88A16;
  --color-accent-soft: #FBF3DC;
  --color-cream: #FAF7F0;
  --color-surface: #FFFFFF;
  --color-ink: #1C2421;
  --color-muted: #5B6661;
  --color-line: #E6E0D3;
  --color-success: #1E8E5A;
  --color-danger: #C0392B;
  --color-warning: #E08E0B;

  --font-heading: var(--font-jakarta), ui-sans-serif, system-ui, sans-serif;
  --font-sans: var(--font-inter), ui-sans-serif, system-ui, sans-serif;
  --font-arabic: var(--font-naskh), serif;

  --radius-card: 1rem;     /* 16px */
  --radius-control: 0.75rem; /* 12px */
  --shadow-card: 0 4px 20px rgb(6 59 48 / 0.06);
  --shadow-card-hover: 0 10px 30px rgb(6 59 48 / 0.10);
}

body { @apply bg-cream text-ink font-sans antialiased; }
```

## 2. Tipografi

| Peran | Font (Google Fonts via `next/font`) | Bobot |
|---|---|---|
| Heading | **Plus Jakarta Sans** (`--font-jakarta`) | 700, 800 |
| Body & UI | **Inter** (`--font-inter`) | 400, 500, 600 |
| Teks Arab | **Noto Naskh Arabic** (`--font-naskh`), `dir="rtl"`, `lang="ar"` | 400, 700 |

| Elemen | Mobile | Desktop | Line-height | Catatan |
|---|---|---|---|---|
| H1 | 32px | 56px | 1.1 | `font-heading font-extrabold`, `tracking-tight` |
| H2 | 26px | 40px | 1.2 | |
| H3 | 20px | 24px | 1.3 | |
| Body | 16px | 17–18px | 1.6 | **Minimal 16px** |
| Small/caption | 14px | 14px | 1.5 | Jangan di bawah 13px |
| Eyebrow/overline | 13px uppercase, `tracking-widest`, `text-primary` | | | Di atas H2 |
| Angka biaya | Inter `tabular-nums` semibold | | | Rata kanan di tabel |

Gunakan `clamp()` untuk H1/H2. Panjang baris paragraf maks ±70 karakter (`max-w-prose`).

## 3. Layout & Spasi
- Container: `max-w-6xl` (1152px) + padding `px-5 md:px-8`.
- Jarak antar-section: `py-16 md:py-24`. Section bergantian latar `cream` ↔ `surface` ↔ `primary-dark` (maks 1–2 section gelap per halaman).
- Grid: 1 kolom (mobile) → 2 (md) → 3/4 (lg). Gap `gap-5 md:gap-8`.
- Breakpoint uji wajib: **360, 390, 768, 1024, 1280px**.

## 4. Komponen

### Button
| Varian | Gaya | Pemakaian |
|---|---|---|
| `primary` | `bg-accent text-ink hover:bg-accent-dark font-semibold` | Daftar PSB — **maks 1 per layar** |
| `secondary` | `border-2 border-primary text-primary hover:bg-primary-soft` | Lihat biaya, info lanjutan |
| `ghost` | `text-primary` + ikon panah, underline saat hover | Link "Selengkapnya" |
| `whatsapp` | `bg-[#25D366] text-ink` + ikon WA | Tombol tanya admin |
Semua: tinggi **min 48px**, `rounded-[var(--radius-control)]`, `px-6`, fokus `focus-visible:ring-4 ring-primary/30`. Link keluar (PSB) diberi ikon ↗ dan `rel="noopener"`.

### Card
`bg-surface border border-line rounded-[var(--radius-card)] shadow-[var(--shadow-card)]`, padding `p-6`. Hover (desktop saja): naik 2px + `shadow-card-hover`.

### Badge / Pill
`rounded-full px-3 py-1 text-sm font-medium`. Status PSB: `bg-primary-soft text-primary` + titik hijau berdenyut (hormati `prefers-reduced-motion`).

### Komponen khusus proyek
| Komponen | Deskripsi |
|---|---|
| `StatusPSBBadge` | Membaca `src/data/ppdb.ts`, otomatis menampilkan "Gelombang I dibuka · sisa N hari" / "Segera dibuka" / "Ditutup" berdasarkan tanggal |
| `UnitCard` | Kartu SMPIT/SMAIT/Salaf: usia, fokus, biaya mulai, CTA |
| `FeeCard` | Kartu ringkas biaya per unit + accordion rincian + estimasi tahun pertama |
| `FeeTable` | Tabel 3 kolom (desktop) — di mobile berubah jadi tab per unit |
| `DailyTimeline` | Timeline vertikal jadwal harian (ringkas 8 titik + "lihat lengkap") |
| `StepFlow` | Alur PSB 4 langkah bernomor |
| `FAQAccordion` | Pakai `<details>/<summary>` (tanpa JS) |
| `MobileActionBar` | Bar bawah sticky (muncul setelah scroll 1 layar): `Tanya via WA` + `Daftar` |
| `ArchFrame` | Bingkai foto lengkung mihrab (CSS `border-radius: 999px 999px 1rem 1rem` atau mask SVG) |
| `GeoPattern` | Pola girih/bintang 8 SVG, opacity 4–8%, untuk latar section gelap |
| `PlaceholderImage` | Foto sementara dengan rasio terkunci + label `TODO(foto): deskripsi` |

### Form (dipakai nanti untuk kontak/kunjungan)
Label di atas input (bukan placeholder-as-label), input tinggi 48px, font 16px, `inputmode` sesuai, pesan error di bawah field dengan bahasa manusiawi.

## 5. Ikon, Foto, Ornamen
- Ikon: **lucide-react**, stroke 1.75, ukuran 20/24px, warna `primary`. Jangan campur gaya ikon.
- Foto: cahaya alami, aktivitas nyata, wajah tersenyum, grading hangat konsisten. Rasio standar: hero 4:5 (mobile) / 16:10 (desktop), kartu 4:3, potret 3:4. Putri berjilbab sesuai ketentuan pondok.
- Ornamen: pola geometris tipis, garis emas pendek di bawah eyebrow, lengkung mihrab pada bingkai foto. **Bukan** kaligrafi besar di belakang teks.

## 6. Motion
- Durasi 200–300ms, easing `ease-out`. Fade + translateY 12px saat masuk viewport (sekali saja).
- Tanpa parallax berat, tanpa preloader, tanpa autoplay.
- Wajib menghormati `prefers-reduced-motion: reduce`.

## 7. Checklist Aksesibilitas per Komponen
- [ ] Kontras AA · [ ] Fokus terlihat · [ ] Bisa dioperasikan keyboard · [ ] Target ≥ 44px · [ ] Alt text bermakna (dekoratif → `alt=""`) · [ ] `lang="id"` di `<html>`, `lang="ar"` di teks Arab · [ ] Heading berurutan (1 H1 per halaman)
