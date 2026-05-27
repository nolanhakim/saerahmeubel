import type { Metadata } from "next";
import { Cormorant_Garamond, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const cormorantGaramond = Cormorant_Garamond({
  variable: "--font-serif",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
});

const plusJakartaSans = Plus_Jakarta_Sans({
  variable: "--font-sans",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800"],
});

export const metadata: Metadata = {
  title: "Saerah Meubel | Furnitur Kayu Jati & Kustom Jepara",
  description: "Produsen furnitur kayu jati dan mahoni kualitas ekspor. Melayani pembuatan furnitur kustom dengan sentuhan pengrajin handal Jepara untuk mempercantik hunian Anda.",
  keywords: ["meubel jepara", "furnitur jati", "furniture kustom", "saerah meubel", "meja jati", "kursi jepara"],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="id"
      className={`${cormorantGaramond.variable} ${plusJakartaSans.variable} h-full antialiased`}
      suppressHydrationWarning
    >
      <body className="min-h-full flex flex-col bg-cream-bg text-charcoal-dark dark:bg-zinc-950 dark:text-zinc-50">{children}</body>
    </html>
  );
}

