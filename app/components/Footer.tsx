"use client";
import { MapPin, Phone } from "lucide-react";
import { useEffect, useState } from "react";

export default function Footer() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > 500);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <footer className="bg-charcoal-dark text-alabaster/80 border-t border-warm-beige/20">
      <div className="max-w-[1320px] mx-auto px-6 md:px-10 pt-16 pb-10">
        <div className="grid md:grid-cols-12 gap-10 pb-12 border-b border-alabaster/10">
          <div className="md:col-span-5">
            <div className="font-serif text-2xl font-semibold tracking-[0.06em] text-alabaster">
              SAERAH MEUBEL
            </div>
            <div className="font-mono text-[10px] tracking-[0.18em] uppercase text-amber-gold mt-1">
              Mebel Pilihan Sukoharjo
            </div>
            <p className="mt-4 text-sm leading-relaxed text-alabaster/65 max-w-[38ch]">
              Produsen furnitur kayu jati dan mahoni kualitas ekspor. Konstruksi purus tradisional oleh pengrajin handal Jepara.
            </p>
            <div className="mt-6 flex flex-col gap-2.5 text-sm text-alabaster/75">
              <span className="inline-flex items-center gap-2.5">
                <MapPin className="w-4 h-4 text-amber-gold shrink-0" />
                Jl. Dr. Muwardi No. 19–29, Sukoharjo
              </span>
              <a
                href="https://wa.me/6285879173751"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2.5 hover:text-amber-gold transition-colors w-fit"
              >
                <Phone className="w-4 h-4 text-amber-gold shrink-0" />
                +62 858-7917-3751
              </a>
            </div>
          </div>

          <div className="md:col-span-3">
            <div className="font-mono text-[11px] uppercase tracking-[0.14em] text-alabaster/50">
              Navigasi
            </div>
            <ul className="mt-4 space-y-2.5 text-sm text-alabaster/70">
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
                <a href="#contact" className="hover:text-amber-gold transition-colors">
                  Kontak
                </a>
              </li>
            </ul>
          </div>

          <div className="md:col-span-4">
            <div className="font-mono text-[11px] uppercase tracking-[0.14em] text-alabaster/50">
              Jam Pelayanan Showroom
            </div>
            <div className="mt-4 rounded-lg bg-alabaster/[0.04] border border-alabaster/10 p-5">
              <div className="text-sm font-semibold text-alabaster">
                Buka Setiap Hari
              </div>
              <div className="font-mono text-xs text-alabaster/60 mt-1">
                08.00–17.00 WIB
              </div>
              <a
                href="https://wa.me/6285879173751?text=Halo%20Saerah%20Meubel"
                target="_blank"
                rel="noopener noreferrer"
                className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-md bg-amber-gold hover:bg-[#9e6939] text-charcoal-dark text-sm font-semibold py-2.5 transition-colors"
              >
                Chat WhatsApp
              </a>
            </div>
          </div>
        </div>

        <div className="pt-7 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-alabaster/45">
          <span>
            © {new Date().getFullYear()} Saerah Meubel. Hak Cipta Dilindungi.
          </span>
          <span className="font-mono text-[11px]">
            Sukoharjo, Jawa Tengah
          </span>
        </div>
      </div>

      {show && (
        <button
          type="button"
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          className="fixed bottom-6 right-6 z-40 w-10 h-10 grid place-items-center rounded-md bg-wood-primary hover:bg-wood-dark text-alabaster border border-warm-beige/20 shadow-lg transition-colors"
          aria-label="Kembali ke atas"
        >
          <span className="text-xs font-semibold">Atas</span>
        </button>
      )}
    </footer>
  );
}
