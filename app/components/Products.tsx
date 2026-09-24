"use client";
import { useState, useRef } from "react";
import Image from "next/image";
import { Search, X, Check, ArrowUpRight, ShoppingBag } from "lucide-react";
import { gsap, useGSAP } from "../lib/gsap";

interface Product { id: number; name: string; category: string; image: string; wood: string; finishing: string; size: string; desc: string; features: string[]; }
const productsData: Product[] = [
  { id: 1, name: "Kursi Jati Jok Biru", category: "Kursi & Sofa", image: "/kursi.jpeg", wood: "Kayu Jati Pilihan", finishing: "Natural Gloss Polished", size: "Kursi Makan / Tamu Standar", desc: "Kursi kayu jati solid dengan dudukan busa jok kain biru yang elegan.", features: ["Rangka kayu jati tua kokoh", "Jok busa tebal kain biru", "Senderan ergonomis", "Konstruksi purus"] },
  { id: 2, name: "Kursi Bangku Jati Teras", category: "Kursi & Sofa", image: "/kursi2.jpeg", wood: "Kayu Jati Pilihan", finishing: "Natural High-Gloss Teak Oil", size: "150 x 60 x 85 cm", desc: "Bangku teras panjang jati solid gloss tinggi, serat alami menonjol.", features: ["Finishing tahan cuaca", "Sandaran jari-jari klasik", "Kayu tebal tahan beban", "Ampelas halus"] },
  { id: 3, name: "Lemari Ukir Bambu", category: "Lemari & Kabinet", image: "/lemari.jpeg", wood: "Kayu Jati Pilihan", finishing: "Natural Satin Wood Varnish", size: "120 x 55 x 200 cm", desc: "Lemari 2 pintu ukir bambu + cermin panjang, laci bawah.", features: ["Ukiran bambu detail", "Cermin terintegrasi", "Sekat lapang", "Kunci kuningan"] },
  { id: 4, name: "Lemari Minimalis Klasik", category: "Lemari & Kabinet", image: "/lemari2.jpeg", wood: "Kayu Jati Pilihan", finishing: "Natural Melamine Satin", size: "115 x 50 x 190 cm", desc: "Lemari 2 pintu panel lengkung klasik, bersih dan awet.", features: ["Panel kayu tebal", "Serat alami hangat", "Kunci keamanan", "Konstruksi kokoh"] },
  { id: 5, name: "Meja Konsol & Rak", category: "Meja & Konsol", image: "/meja.jpeg", wood: "Kayu Jati Pilihan", finishing: "Natural Raw/Satin", size: "120 x 40 x 75 cm", desc: "Konsol minimalis rak kisi bawah — pajangan, kerja, atau storage.", features: ["Kaki kokoh", "Rak kisi sirkulasi baik", "Entryway / kerja", "Opsi unfinished"] },
  { id: 6, name: "Kursi Stool Dingklik Bulat", category: "Kustom & Stool", image: "/kustom3.jpeg", wood: "Kayu Jati & Mahoni", finishing: "Natural Smooth Varnish", size: "Ø 30 cm, T 45 cm", desc: "Stool bulat ringan kuat — warung, teras, kafe.", features: ["Dudukan utuh tebal", "Kaki miring stabil", "Ringkas portable", "Pasak kayu"] },
  { id: 7, name: "Rak Sudut Jati Melengkung", category: "Kustom & Stool", image: "/kustom2.jpeg", wood: "Kayu Jati Pilihan", finishing: "Natural High-Gloss Melamine", size: "45 x 45 x 120 cm", desc: "Rak sudut 4 tingkat melengkung — hiasan, tanaman, buku.", features: ["Hemat tempat", "Kilap mudah dibersihkan", "Tahan beban berat", "Stabil di sudut"] },
  { id: 8, name: "Set Meja Kursi Belajar", category: "Kustom & Stool", image: "/kustom.jpeg", wood: "Kayu Akasia & Jati", finishing: "Semi-Gloss Varnish", size: "Meja 60×50×75 cm", desc: "Paket meja+kursi sekolah kuat — laci lapang, sandaran ergonomis.", features: ["Tahan benturan", "Laci lapang", "Ergonomis", "Harga proyek"] },
];
const cats = ["Semua", "Kursi & Sofa", "Lemari & Kabinet", "Meja & Konsol", "Kustom & Stool"];

export default function Products() {
  const [cat, setCat] = useState("Semua");
  const [q, setQ] = useState("");
  const [selected, setSelected] = useState<Product | null>(null);
  const ref = useRef<HTMLElement>(null);
  const filtered = productsData.filter((p) => (cat === "Semua" || p.category === cat) && p.name.toLowerCase().includes(q.toLowerCase()));

  useGSAP(() => {
    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      gsap.from(".prod-head > *", { y: 14, autoAlpha: 0, duration: 0.55, stagger: 0.06, ease: "power2.out", scrollTrigger: { trigger: ref.current, start: "top 82%" } });
    });
    return () => mm.revert();
  }, { scope: ref });

  useGSAP(() => {
    if (!selected) return;
    gsap.fromTo(".prod-modal", { y: 16, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: 0.45, ease: "power3.out" });
  }, { dependencies: [selected] });

  return (
    <section ref={ref} id="products" className="py-20 lg:py-28 bg-white">
      <div className="max-w-[1280px] mx-auto px-6 md:px-10">
        <div className="prod-head flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-8">
          <div>
            <span className="inline-flex text-[11px] font-bold uppercase tracking-[0.18em] text-wood-primary bg-parchment border border-warm-beige rounded-full px-3 py-1">Katalog Produk</span>
            <h2 className="mt-4 font-serif text-[clamp(1.9rem,4vw,3rem)] font-light tracking-[-0.03em] leading-[1.05] text-charcoal-dark">Karya pilihan dari<br />workshop kami.</h2>
            <p className="mt-3 max-w-[52ch] text-sm leading-relaxed text-charcoal-dark/60 font-light">Jelajahi portofolio standar. Kustom ukuran, kayu, warna finishing sesuai keinginan Anda.</p>
          </div>
          <div className="relative w-full lg:w-[320px] shrink-0">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-charcoal-dark/40" />
            <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Cari nama produk..." className="w-full pl-10 pr-4 py-3 rounded-full border border-warm-beige bg-cream-bg text-sm focus:outline-none focus:border-wood-primary focus:bg-white transition-colors" />
          </div>
        </div>

        <div className="flex flex-wrap gap-2 mb-8">
          {cats.map((c) => (
            <button key={c} onClick={() => setCat(c)} className={`px-4 py-2 rounded-full text-xs font-bold tracking-wide border transition-colors ${cat === c ? "bg-charcoal-dark text-white border-charcoal-dark" : "bg-white text-charcoal-dark/70 border-warm-beige hover:border-charcoal-dark/30 hover:text-charcoal-dark"}`}>{c}</button>
          ))}
        </div>

        {filtered.length ? (
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5 lg:gap-6">
            {filtered.map((p) => (
              <div key={p.id} className="group flex flex-col rounded-[20px] overflow-hidden bg-white border border-warm-beige hover:border-charcoal-dark/15 hover:shadow-[0_12px_32px_rgba(23,20,18,0.08)] transition-all">
                <div className="relative aspect-[4/3] overflow-hidden bg-zinc-100">
                  <Image src={p.image} alt={p.name} fill sizes="(max-width: 768px) 100vw, 25vw" className="object-cover group-hover:scale-[1.04] transition-transform duration-700" />
                  <span className="absolute top-3 left-3 text-[10px] font-bold tracking-widest uppercase bg-white/90 backdrop-blur px-2.5 py-1 rounded-full border border-warm-beige">{p.category}</span>
                </div>
                <div className="p-4 flex flex-col flex-1">
                  <h3 className="font-serif text-[15px] font-semibold leading-tight text-charcoal-dark group-hover:text-wood-primary transition-colors">{p.name}</h3>
                  <div className="text-[11px] tracking-wide font-semibold text-charcoal-dark/40 mt-1">{p.wood}</div>
                  <p className="mt-2 text-[13px] leading-relaxed text-charcoal-dark/60 line-clamp-2">{p.desc}</p>
                  <button onClick={() => setSelected(p)} className="mt-4 inline-flex items-center gap-1.5 text-xs font-bold tracking-wide text-wood-primary hover:text-wood-dark">Detail <ArrowUpRight className="w-3.5 h-3.5" /></button>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-16 rounded-2xl border border-dashed border-warm-beige bg-cream-bg text-sm text-charcoal-dark/60">Tidak ditemukan. Coba kata kunci lain.</div>
        )}
      </div>

      {selected && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div onClick={() => setSelected(null)} className="absolute inset-0 bg-charcoal-dark/50 backdrop-blur-sm" />
          <div className="prod-modal relative w-full max-w-[880px] max-h-[90vh] overflow-hidden rounded-[24px] bg-white shadow-2xl flex flex-col md:flex-row">
            <button onClick={() => setSelected(null)} className="absolute top-3 right-3 z-10 w-9 h-9 grid place-items-center rounded-full bg-charcoal-dark text-white hover:bg-black transition-colors" aria-label="Tutup"><X className="w-4 h-4" /></button>
            <div className="relative h-[220px] md:h-auto md:w-[46%] shrink-0 bg-zinc-100">
              <Image src={selected.image} alt={selected.name} fill className="object-cover" sizes="50vw" />
            </div>
            <div className="p-6 md:p-7 flex flex-col overflow-auto flex-1">
              <span className="text-[10px] font-bold tracking-widest uppercase text-wood-primary">{selected.category}</span>
              <h3 className="mt-1 font-serif text-xl font-bold tracking-tight text-charcoal-dark">{selected.name}</h3>
              <div className="text-xs font-semibold tracking-wide text-charcoal-dark/40 mt-1">{selected.wood}</div>
              <p className="mt-3 text-sm leading-relaxed text-charcoal-dark/65">{selected.desc}</p>
              <div className="mt-5 grid grid-cols-2 gap-3 text-xs">
                <div className="rounded-xl bg-cream-bg border border-warm-beige px-3 py-2.5"><div className="text-[10px] tracking-widest uppercase font-bold text-charcoal-dark/40">Finishing</div><div className="font-semibold text-charcoal-dark mt-0.5">{selected.finishing}</div></div>
                <div className="rounded-xl bg-cream-bg border border-warm-beige px-3 py-2.5"><div className="text-[10px] tracking-widest uppercase font-bold text-charcoal-dark/40">Dimensi</div><div className="font-semibold text-charcoal-dark mt-0.5">{selected.size}</div></div>
              </div>
              <ul className="mt-5 space-y-2">
                {selected.features.map((f) => (<li key={f} className="flex gap-2 text-sm text-charcoal-dark/75"><Check className="w-4 h-4 text-wood-primary mt-0.5 shrink-0" />{f}</li>))}
              </ul>
              <a href={`https://wa.me/6285879173751?text=${encodeURIComponent(`Halo Saerah Meubel, saya ingin tanya detail ${selected.name}`)}`} target="_blank" rel="noopener noreferrer" className="mt-6 inline-flex items-center justify-center gap-2 w-full py-3.5 rounded-full bg-wood-primary hover:bg-wood-dark text-white text-sm font-bold transition-colors"><ShoppingBag className="w-4 h-4" /> Tanyakan / Pesan</a>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
