"use client";
import { useState, useRef, useEffect } from "react";
import Image from "next/image";
import { Search, X, Check, ShoppingBag } from "lucide-react";
import { gsap, useGSAP } from "../lib/gsap";

interface Product {
  id: number;
  name: string;
  category: string;
  image: string;
  wood: string;
  finishing: string;
  size: string;
  desc: string;
  features: string[];
}

const productsData: Product[] = [
  {
    id: 1,
    name: "Kursi Jati Jok Biru",
    category: "Kursi & Sofa",
    image: "/kursi.jpeg",
    wood: "Kayu Jati Pilihan",
    finishing: "Natural Gloss Polished",
    size: "Kursi Makan / Tamu Standar",
    desc: "Kursi kayu jati solid dengan dudukan busa jok kain biru yang elegan.",
    features: [
      "Rangka kayu jati tua kokoh",
      "Jok busa tebal kain biru",
      "Sandaran ergonomis",
      "Konstruksi purus",
    ],
  },
  {
    id: 2,
    name: "Kursi Bangku Jati Teras",
    category: "Kursi & Sofa",
    image: "/kursi2.jpeg",
    wood: "Kayu Jati Pilihan",
    finishing: "Natural High-Gloss Teak Oil",
    size: "150 x 60 x 85 cm",
    desc: "Bangku teras panjang jati solid gloss tinggi, serat alami menonjol.",
    features: [
      "Finishing tahan cuaca",
      "Sandaran jari-jari klasik",
      "Kayu tebal tahan beban",
      "Ampelas halus",
    ],
  },
  {
    id: 3,
    name: "Lemari Ukir Bambu",
    category: "Lemari & Kabinet",
    image: "/lemari.jpeg",
    wood: "Kayu Jati Pilihan",
    finishing: "Natural Satin Wood Varnish",
    size: "120 x 55 x 200 cm",
    desc: "Lemari 2 pintu ukir bambu + cermin panjang, laci bawah.",
    features: [
      "Ukiran bambu detail",
      "Cermin terintegrasi",
      "Sekat lapang",
      "Kunci kuningan",
    ],
  },
  {
    id: 4,
    name: "Lemari Minimalis Klasik",
    category: "Lemari & Kabinet",
    image: "/lemari2.jpeg",
    wood: "Kayu Jati Pilihan",
    finishing: "Natural Melamine Satin",
    size: "115 x 50 x 190 cm",
    desc: "Lemari 2 pintu panel lengkung klasik, bersih dan awet.",
    features: [
      "Panel kayu tebal",
      "Serat alami hangat",
      "Kunci keamanan",
      "Konstruksi kokoh",
    ],
  },
  {
    id: 5,
    name: "Meja Konsol & Rak",
    category: "Meja & Konsol",
    image: "/meja.jpeg",
    wood: "Kayu Jati Pilihan",
    finishing: "Natural Raw/Satin",
    size: "120 x 40 x 75 cm",
    desc: "Konsol minimalis rak kisi bawah — pajangan, kerja, atau storage.",
    features: [
      "Kaki kokoh",
      "Rak kisi sirkulasi baik",
      "Entryway / kerja",
      "Opsi unfinished",
    ],
  },
  {
    id: 6,
    name: "Kursi Stool Dingklik Bulat",
    category: "Kustom & Stool",
    image: "/kustom3.jpeg",
    wood: "Kayu Jati & Mahoni",
    finishing: "Natural Smooth Varnish",
    size: "Ø 30 cm, T 45 cm",
    desc: "Stool bulat ringan kuat — warung, teras, kafe.",
    features: [
      "Dudukan utuh tebal",
      "Kaki miring stabil",
      "Ringkas portable",
      "Pasak kayu",
    ],
  },
  {
    id: 7,
    name: "Rak Sudut Jati Melengkung",
    category: "Kustom & Stool",
    image: "/kustom2.jpeg",
    wood: "Kayu Jati Pilihan",
    finishing: "Natural High-Gloss Melamine",
    size: "45 x 45 x 120 cm",
    desc: "Rak sudut 4 tingkat melengkung — hiasan, tanaman, buku.",
    features: [
      "Hemat tempat",
      "Kilap mudah dibersihkan",
      "Tahan beban berat",
      "Stabil di sudut",
    ],
  },
  {
    id: 8,
    name: "Set Meja Kursi Belajar",
    category: "Kustom & Stool",
    image: "/kustom.jpeg",
    wood: "Kayu Akasia & Jati",
    finishing: "Semi-Gloss Varnish",
    size: "Meja 60 x 50 x 75 cm",
    desc: "Paket meja+kursi sekolah kuat — laci lapang, sandaran ergonomis.",
    features: [
      "Tahan benturan",
      "Laci lapang",
      "Ergonomis",
      "Harga proyek",
    ],
  },
];

const cats = [
  "Semua",
  "Kursi & Sofa",
  "Lemari & Kabinet",
  "Meja & Konsol",
  "Kustom & Stool",
];

export default function Products() {
  const [cat, setCat] = useState("Semua");
  const [q, setQ] = useState("");
  const [selected, setSelected] = useState<Product | null>(null);
  const ref = useRef<HTMLElement>(null);

  const filtered = productsData.filter(
    (p) =>
      (cat === "Semua" || p.category === cat) &&
      p.name.toLowerCase().includes(q.toLowerCase())
  );

  useEffect(() => {
    if (!selected) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelected(null);
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [selected]);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.from(".prod-head > *", {
          y: 14,
          autoAlpha: 0,
          duration: 0.55,
          stagger: 0.06,
          ease: "power2.out",
          scrollTrigger: { trigger: ref.current, start: "top 82%" },
        });
      });
      return () => mm.revert();
    },
    { scope: ref }
  );

  useGSAP(
    () => {
      if (!selected) return;
      gsap.fromTo(
        ".prod-modal",
        { y: 16, autoAlpha: 0 },
        { y: 0, autoAlpha: 1, duration: 0.38, ease: "power3.out" }
      );
    },
    { dependencies: [selected] }
  );

  return (
    <section
      ref={ref}
      id="products"
      className="py-20 lg:py-28 bg-alabaster border-b border-warm-beige"
    >
      <div className="max-w-[1320px] mx-auto px-6 md:px-10">
        <div className="prod-head flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-8 border-b border-warm-beige">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-wood-primary">
              Katalog Produk
            </p>
            <h2 className="mt-3 font-serif text-[clamp(2rem,4vw,3.15rem)] font-normal tracking-[-0.02em] leading-[1.06] text-charcoal-dark">
              Karya pilihan dari workshop kami
            </h2>
            <p className="mt-3 max-w-[52ch] text-sm leading-relaxed text-charcoal-dark/65">
              Jelajahi portofolio standar kami. Seluruh ukuran, jenis kayu, dan warna finishing dapat disesuaikan dengan kebutuhan ruang Anda.
            </p>
          </div>

          <div className="relative w-full lg:w-[320px] shrink-0">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-charcoal-dark/45" />
            <input
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder="Cari nama produk..."
              aria-label="Cari produk"
              className="w-full pl-10 pr-9 py-2.5 rounded-md border border-warm-beige bg-cream-bg text-sm text-charcoal-dark placeholder:text-charcoal-dark/45 focus:outline-none focus:border-wood-primary focus:bg-alabaster transition-colors"
            />
            {q && (
              <button
                type="button"
                onClick={() => setQ("")}
                aria-label="Hapus pencarian"
                className="absolute right-2.5 top-1/2 -translate-y-1/2 w-6 h-6 grid place-items-center rounded text-charcoal-dark/50 hover:text-charcoal-dark"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            )}
          </div>
        </div>

        <div
          role="tablist"
          aria-label="Filter kategori produk"
          className="mt-6 flex flex-wrap gap-2 pb-8"
        >
          {cats.map((c) => {
            const count =
              c === "Semua"
                ? productsData.length
                : productsData.filter((p) => p.category === c).length;
            const active = cat === c;
            return (
              <button
                key={c}
                role="tab"
                aria-selected={active}
                onClick={() => setCat(c)}
                className={`inline-flex items-center gap-2 px-4 py-2 rounded-md text-xs font-semibold border transition-colors ${
                  active
                    ? "bg-charcoal-dark text-alabaster border-charcoal-dark"
                    : "bg-cream-bg text-charcoal-dark/70 border-warm-beige hover:border-charcoal-dark/35 hover:text-charcoal-dark"
                }`}
              >
                <span>{c}</span>
                <span
                  className={`font-mono text-[10px] tabular-nums ${
                    active ? "text-alabaster/70" : "text-charcoal-dark/45"
                  }`}
                >
                  {count}
                </span>
              </button>
            );
          })}
        </div>

        {filtered.length ? (
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {filtered.map((p) => (
              <article
                key={p.id}
                className="group flex flex-col rounded-xl overflow-hidden bg-cream-bg border border-warm-beige hover:border-charcoal-dark/25 transition-colors"
              >
                <button
                  type="button"
                  onClick={() => setSelected(p)}
                  className="relative aspect-[4/3] overflow-hidden bg-parchment text-left w-full"
                >
                  <Image
                    src={p.image}
                    alt={p.name}
                    fill
                    sizes="(max-width: 768px) 100vw, 25vw"
                    className="object-cover group-hover:scale-[1.04] transition-transform duration-700 ease-out"
                  />
                </button>

                <div className="p-4 sm:p-5 flex flex-col flex-1">
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-[10px] uppercase tracking-[0.12em] text-wood-primary">
                      {p.category}
                    </span>
                    <span className="font-mono text-[10px] text-charcoal-dark/45 tabular-nums">
                      #{String(p.id).padStart(2, "0")}
                    </span>
                  </div>

                  <h3 className="mt-1.5 font-serif text-lg font-semibold leading-snug text-charcoal-dark group-hover:text-wood-primary transition-colors">
                    <button
                      type="button"
                      onClick={() => setSelected(p)}
                      className="text-left"
                    >
                      {p.name}
                    </button>
                  </h3>

                  <div className="text-xs text-charcoal-dark/55 mt-1">{p.wood}</div>

                  <p className="mt-2.5 text-[13px] leading-relaxed text-charcoal-dark/70 line-clamp-2">
                    {p.desc}
                  </p>

                  <div className="mt-auto pt-4">
                    <div className="border-t border-warm-beige pt-3 flex items-center justify-between">
                      <button
                        type="button"
                        onClick={() => setSelected(p)}
                        className="inline-flex items-center gap-1.5 text-xs font-semibold text-wood-primary hover:text-wood-dark transition-colors"
                      >
                        Lihat Detail
                      </button>
                    </div>
                  </div>
                </div>
              </article>
            ))}
          </div>
        ) : (
          <div className="text-center py-16 rounded-xl border border-dashed border-warm-beige bg-cream-bg">
            <p className="text-sm text-charcoal-dark/70">
              Produk tidak ditemukan untuk kata kunci tersebut.
            </p>
            <button
              type="button"
              onClick={() => {
                setQ("");
                setCat("Semua");
              }}
              className="mt-4 inline-flex items-center px-4 py-2 rounded-md border border-warm-beige bg-alabaster text-xs font-semibold text-charcoal-dark hover:border-charcoal-dark/35 transition-colors"
            >
              Reset Filter
            </button>
          </div>
        )}
      </div>

      {selected && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="modal-product-title"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
        >
          <div
            onClick={() => setSelected(null)}
            className="absolute inset-0 bg-charcoal-dark/60 backdrop-blur-[3px]"
            aria-hidden="true"
          />
          <div className="prod-modal relative w-full max-w-[900px] max-h-[90dvh] overflow-hidden rounded-xl bg-alabaster border border-warm-beige shadow-2xl flex flex-col md:flex-row">
            <button
              type="button"
              onClick={() => setSelected(null)}
              className="absolute top-3.5 right-3.5 z-10 w-9 h-9 grid place-items-center rounded-md bg-charcoal-dark text-alabaster hover:bg-wood-primary transition-colors"
              aria-label="Tutup detail produk"
            >
              <X className="w-4 h-4" />
            </button>

            <div className="relative h-[240px] md:h-auto md:w-[46%] shrink-0 bg-parchment border-b md:border-b-0 md:border-r border-warm-beige">
              <Image
                src={selected.image}
                alt={selected.name}
                fill
                className="object-cover"
                sizes="(max-width: 768px) 100vw, 45vw"
              />
            </div>

            <div className="p-6 md:p-8 flex flex-col overflow-auto flex-1">
              <span className="font-mono text-[10px] font-medium tracking-[0.14em] uppercase text-wood-primary">
                {selected.category}
              </span>
              <h3
                id="modal-product-title"
                className="mt-1.5 font-serif text-2xl font-semibold tracking-tight text-charcoal-dark"
              >
                {selected.name}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-charcoal-dark/70">
                {selected.desc}
              </p>

              <div className="mt-6 grid grid-cols-2 gap-3 border-y border-warm-beige py-4">
                <div>
                  <div className="font-mono text-[10px] tracking-[0.12em] uppercase text-charcoal-dark/50">
                    Material
                  </div>
                  <div className="text-xs font-semibold text-charcoal-dark mt-1">
                    {selected.wood}
                  </div>
                </div>
                <div className="border-l border-warm-beige pl-3">
                  <div className="font-mono text-[10px] tracking-[0.12em] uppercase text-charcoal-dark/50">
                    Dimensi
                  </div>
                  <div className="font-mono text-xs font-medium text-charcoal-dark mt-1 tabular-nums">
                    {selected.size}
                  </div>
                </div>
                <div className="col-span-2 pt-2 border-t border-warm-beige/60">
                  <div className="font-mono text-[10px] tracking-[0.12em] uppercase text-charcoal-dark/50">
                    Finishing
                  </div>
                  <div className="text-xs font-semibold text-charcoal-dark mt-1">
                    {selected.finishing}
                  </div>
                </div>
              </div>

              <ul className="mt-5 space-y-2.5">
                {selected.features.map((f) => (
                  <li
                    key={f}
                    className="flex items-start gap-2.5 text-sm text-charcoal-dark/75"
                  >
                    <Check className="w-4 h-4 text-wood-primary mt-0.5 shrink-0" />
                    <span>{f}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-auto pt-6">
                <a
                  href={`https://wa.me/6285879173751?text=${encodeURIComponent(
                    `Halo Saerah Meubel, saya ingin menanyakan detail dan harga untuk ${selected.name}`
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 w-full py-3.5 rounded-md bg-wood-primary hover:bg-wood-dark text-alabaster text-sm font-semibold transition-colors"
                >
                  <ShoppingBag className="w-4 h-4" />
                  Tanyakan &amp; Pesan via WhatsApp
                </a>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
