"use client";
import { ArrowUp, MapPin, Phone, Mail } from "lucide-react";
import { useEffect, useState } from "react";

export default function Footer() {
  const [show, setShow] = useState(false);
  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > 500);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  return (
    <footer className="bg-charcoal-dark text-zinc-300">
      <div className="max-w-[1280px] mx-auto px-6 md:px-10 pt-14 pb-8">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-10 pb-10 border-b border-white/10">
          <div>
            <div className="font-serif text-2xl font-bold tracking-widest text-amber-gold">SAERAH</div>
            <div className="text-[10px] tracking-[0.28em] uppercase text-white/40 font-semibold -mt-1">Mebel Pilihan</div>
            <p className="mt-4 text-sm leading-relaxed text-white/60 font-light">Produsen furnitur kayu jati & mahoni kualitas ekspor. Konstruksi kokoh khas pengrajin handal Jepara.</p>
            <div className="mt-5 flex flex-col gap-2 text-sm text-white/70">
              <span className="inline-flex items-center gap-2"><MapPin className="w-4 h-4 text-amber-gold" /> Sukoharjo, Jawa Tengah</span>
              <span className="inline-flex items-center gap-2"><Phone className="w-4 h-4 text-amber-gold" /> +62 858-7917-3751</span>
            </div>
          </div>
          <div>
            <div className="text-sm font-bold tracking-wide text-white">Navigasi</div>
            <ul className="mt-4 space-y-2.5 text-sm text-white/60">
              <li><a href="#home" className="hover:text-amber-gold transition-colors">Beranda</a></li>
              <li><a href="#about" className="hover:text-amber-gold transition-colors">Tentang Kami</a></li>
              <li><a href="#collections" className="hover:text-amber-gold transition-colors">Koleksi Ruang</a></li>
              <li><a href="#products" className="hover:text-amber-gold transition-colors">Katalog Produk</a></li>
              <li><a href="#contact" className="hover:text-amber-gold transition-colors">Kontak</a></li>
            </ul>
          </div>
          <div>
            <div className="text-sm font-bold tracking-wide text-white">Kategori</div>
            <ul className="mt-4 space-y-2.5 text-sm text-white/60">
              <li><a href="#products" className="hover:text-amber-gold transition-colors">Ruang Tamu & Sofa</a></li>
              <li><a href="#products" className="hover:text-amber-gold transition-colors">Set Meja Makan Solid</a></li>
              <li><a href="#products" className="hover:text-amber-gold transition-colors">Lemari & Kabinet</a></li>
              <li><a href="#products" className="hover:text-amber-gold transition-colors">Meja Konsol & Rak</a></li>
              <li><a href="#contact" className="hover:text-amber-gold transition-colors">Kustom Bespoke</a></li>
            </ul>
          </div>
          <div>
            <div className="text-sm font-bold tracking-wide text-white">Jam Pelayanan</div>
            <div className="mt-4 rounded-2xl bg-white/[0.06] border border-white/10 p-4">
              <div className="text-sm font-semibold text-white">Setiap Hari</div>
              <div className="text-sm text-white/60">08:00–17:00 WIB</div>
              <a href="https://wa.me/6285879173751" target="_blank" rel="noopener noreferrer" className="mt-4 inline-flex w-full items-center justify-center rounded-full bg-amber-gold hover:bg-[#b87a45] text-white text-sm font-bold py-2.5 transition-colors">Chat WhatsApp</a>
            </div>
          </div>
        </div>
        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-white/40">
          <span>© {new Date().getFullYear()} Saerah Meubel. Hak Cipta Dilindungi.</span>
          <span className="inline-flex items-center gap-1"><Mail className="w-3 h-3" /> saerahmeubel · Sukoharjo</span>
        </div>
      </div>
      {show && (
        <button onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })} className="fixed bottom-6 right-6 z-40 w-11 h-11 grid place-items-center rounded-full bg-wood-primary hover:bg-wood-dark text-white shadow-lg transition-colors" aria-label="Ke atas"><ArrowUp className="w-5 h-5" /></button>
      )}
    </footer>
  );
}
