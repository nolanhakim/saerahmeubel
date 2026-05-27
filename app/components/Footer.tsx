"use client";

import { Instagram, Facebook, Youtube, ArrowUp } from "lucide-react";
import { useEffect, useState } from "react";

export default function Footer() {
  const [showScroll, setShowScroll] = useState(false);

  useEffect(() => {
    const checkScrollTop = () => {
      if (!showScroll && window.scrollY > 400) {
        setShowScroll(true);
      } else if (showScroll && window.scrollY <= 400) {
        setShowScroll(false);
      }
    };
    window.addEventListener("scroll", checkScrollTop);
    return () => window.removeEventListener("scroll", checkScrollTop);
  }, [showScroll]);

  const scrollTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="relative bg-zinc-950 text-zinc-400 pt-16 pb-8 border-t border-zinc-900 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          {/* Brand Column */}
          <div className="flex flex-col gap-4">
            <a href="#home" className="flex flex-col">
              <span className="font-serif text-3xl font-bold tracking-wider text-amber-gold">
                SAERAH
              </span>
              <span className="text-[10px] uppercase tracking-[0.25em] text-zinc-400 -mt-1 font-semibold">
                Mebel Pilihan
              </span>
            </a>
            <p className="text-sm text-zinc-500 leading-relaxed font-light mt-2">
              Produsen furnitur kayu jati dan mahoni kualitas ekspor, melayani
              pembuatan custom berkontruksi kokoh khas pengrajin handal.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-serif text-lg font-bold text-zinc-150 mb-6 tracking-wide">
              Navigasi Cepat
            </h4>
            <ul className="space-y-3.5 text-sm font-medium">
              <li>
                <a href="#home" className="hover:text-amber-gold transition-colors">
                  Beranda
                </a>
              </li>
              <li>
                <a href="#about" className="hover:text-amber-gold transition-colors">
                  Tentang Kami
                </a>
              </li>
              <li>
                <a href="#collections" className="hover:text-amber-gold transition-colors">
                  Koleksi Ruang
                </a>
              </li>
              <li>
                <a href="#products" className="hover:text-amber-gold transition-colors">
                  Katalog Produk
                </a>
              </li>
              <li>
                <a href="#why-choose-us" className="hover:text-amber-gold transition-colors">
                  Keunggulan Kami
                </a>
              </li>
            </ul>
          </div>

          {/* Catalog Categories */}
          <div>
            <h4 className="font-serif text-lg font-bold text-zinc-150 mb-6 tracking-wide">
              Kategori Furnitur
            </h4>
            <ul className="space-y-3.5 text-sm font-light">
              <li>
                <a href="#products" className="hover:text-amber-gold transition-colors">
                  Ruang Tamu & Sofa
                </a>
              </li>
              <li>
                <a href="#products" className="hover:text-amber-gold transition-colors">
                  Set Meja Makan Solid
                </a>
              </li>
              <li>
                <a href="#products" className="hover:text-amber-gold transition-colors">
                  Tempat Tidur & Nakas
                </a>
              </li>
              <li>
                <a href="#products" className="hover:text-amber-gold transition-colors">
                  Sideboard, Buffet & Credenza
                </a>
              </li>
              <li>
                <a href="#contact" className="hover:text-amber-gold transition-colors">
                  Pemesanan Desain Kustom
                </a>
              </li>
            </ul>
          </div>

          {/* Office hours & legal */}
          <div>
            <h4 className="font-serif text-lg font-bold text-zinc-150 mb-6 tracking-wide">
              Jam Pelayanan
            </h4>
            <ul className="space-y-4 text-sm font-light">
              <li className="leading-relaxed">
                <span className="block font-semibold text-zinc-400">Setiap Hari</span>
                <span className="text-zinc-500">08:00 - 17:00 WIB</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Line */}
        <div className="border-t border-zinc-900 pt-8 mt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-zinc-650">
          <p>&copy; {new Date().getFullYear()} Saerah Meubel. Hak Cipta Dilindungi.</p>
          <div className="flex gap-6">
            <a href="#privacy" className="hover:underline">
              Kebijakan Privasi
            </a>
            <a href="#terms" className="hover:underline">
              Syarat & Ketentuan
            </a>
          </div>
        </div>
      </div>

      {/* Scroll to Top Button */}
      {showScroll && (
        <button
          onClick={scrollTop}
          className="fixed bottom-6 right-6 z-40 p-3 bg-wood-primary hover:bg-wood-dark text-white rounded-full shadow-lg transition-all duration-300 hover:-translate-y-1 hover:scale-105"
          aria-label="Scroll to top"
          suppressHydrationWarning
        >
          <ArrowUp className="w-5 h-5" />
        </button>
      )}
    </footer>
  );
}
