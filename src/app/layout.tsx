import type { Metadata } from "next";
import { Inter, Noto_Naskh_Arabic, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const jakarta = Plus_Jakarta_Sans({
  variable: "--font-jakarta",
  subsets: ["latin"],
  weight: ["700", "800"],
  display: "swap",
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  display: "swap",
});

const naskh = Noto_Naskh_Arabic({
  variable: "--font-naskh",
  subsets: ["arabic"],
  weight: ["400", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Pondok Pesantren Tebuireng 4 Al-Ishlah",
    template: "%s | Pondok Pesantren Tebuireng 4 Al-Ishlah",
  },
  description:
    "Pondok Pesantren Tebuireng 4 Al-Ishlah di Kuala Gading, Indragiri Hulu, Riau. Unit SMPIT, SMAIT, dan Salaf dengan Madrasah Diniyah.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="id"
      className={`${jakarta.variable} ${inter.variable} ${naskh.variable} scroll-smooth`}
    >
      <body className="min-h-screen flex flex-col">{children}</body>
    </html>
  );
}
