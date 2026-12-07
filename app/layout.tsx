import type { Metadata } from "next";
import { Cormorant_Garamond, Plus_Jakarta_Sans, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { SmoothScroll } from "./components/SmoothScroll";

const cormorantGaramond = Cormorant_Garamond({
  variable: "--font-serif",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  style: ["normal", "italic"],
});

const plusJakartaSans = Plus_Jakarta_Sans({
  variable: "--font-sans",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
});

const jetMono = JetBrains_Mono({
  variable: "--font-mono",
  subsets: ["latin"],
  weight: ["400", "500"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://saerahmeubel.com"),
  title: "Saerah Meubel | Furnitur Kayu Jati & Kustom Jepara",
  description:
    "Produsen furnitur kayu jati dan mahoni kualitas ekspor. Melayani pembuatan furnitur kustom dengan sentuhan pengrajin handal Jepara untuk mempercantik hunian Anda.",
  keywords: [
    "meubel jepara",
    "furnitur jati",
    "furniture kustom",
    "saerah meubel",
    "meja jati",
    "kursi jepara",
  ],
  openGraph: {
    title: "Saerah Meubel | Furnitur Kayu Jati & Kustom Jepara",
    description:
      "Produsen furnitur kayu jati dan mahoni kualitas ekspor. Melayani pembuatan furnitur kustom dengan sentuhan pengrajin handal Jepara untuk mempercantik hunian Anda.",
    url: "https://saerahmeubel.com",
    siteName: "Saerah Meubel",
    images: [
      {
        url: "/saerah.jpeg",
        width: 1200,
        height: 630,
        alt: "Saerah Meubel Showroom",
      },
    ],
    locale: "id_ID",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Saerah Meubel | Furnitur Kayu Jati & Kustom Jepara",
    description:
      "Produsen furnitur kayu jati dan mahoni kualitas ekspor. Melayani pembuatan furnitur kustom dengan sentuhan pengrajin handal Jepara untuk mempercantik hunian Anda.",
    images: ["/saerah.jpeg"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="id"
      className={`${cormorantGaramond.variable} ${plusJakartaSans.variable} ${jetMono.variable} h-full antialiased`}
      suppressHydrationWarning
    >
      <body className="min-h-full flex flex-col bg-cream-bg text-charcoal-dark relative">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:px-4 focus:py-2.5 focus:bg-charcoal-dark focus:text-alabaster focus:text-xs focus:font-semibold focus:rounded-md"
        >
          Lewati ke konten utama
        </a>
        <div className="pointer-events-none fixed inset-0 z-50 bg-grain" aria-hidden="true" />
        <SmoothScroll>{children}</SmoothScroll>
      </body>
    </html>
  );
}
