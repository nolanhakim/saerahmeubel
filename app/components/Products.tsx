"use client";

import { useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { Search, ShoppingBag, X, Check } from "lucide-react";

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
    desc: "Kursi kayu jati solid dengan dudukan busa jok kain biru yang elegan. Sangat nyaman untuk kursi makan maupun kursi tamu formal.",
    features: [
      "Rangka kayu jati tua kokoh tahan rayap",
      "Dudukan jok busa tebal dibalut kain biru",
      "Senderan punggung melengkung ergonomis",
      "Konstruksi purus dengan sambungan lem kayu kuat",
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
    desc: "Set bangku teras panjang berbahan kayu jati solid dengan finishing gloss tinggi yang menonjolkan serat kayu asli. Cocok untuk teras rumah atau ruang tunggu.",
    features: [
      "Finishing tahan cuaca luar ruangan",
      "Desain sandaran jari-jari klasik yang elegan",
      "Kayu jati tebal dan kokoh tahan beban berat",
      "Sisi kayu diampelas halus melengkung aman",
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
    desc: "Lemari pakaian 2 pintu dengan ukiran motif bambu khas pengrajin handal di satu sisi pintu dan cermin panjang di sisi lainnya. Dilengkapi laci bawah.",
    features: [
      "Ukiran bambu tradisional yang detail dan berseni",
      "Cermin pintu panjang terintegrasi langsung",
      "Gantungan baju dan sekat rak pakaian lapang",
      "Kunci pengaman kuningan di setiap pintu",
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
    desc: "Lemari 2 pintu dengan panel kayu jati polos minimalis berbentuk lengkungan atas yang klasik. Memberikan kesan bersih, awet, dan serbaguna.",
    features: [
      "Desain panel kayu jati solid tebal",
      "Warna natural hangat menonjolkan serat jati alami",
      "Dilengkapi kunci keamanan pada kedua pintu",
      "Konstruksi paten kokoh tidak goyah",
    ],
  },
  {
    id: 5,
    name: "Meja Konsol & Rak",
    category: "Meja & Konsol",
    image: "/meja.jpeg",
    wood: "Kayu Jati Pilihan",
    finishing: "Natural Raw/Satin Finish",
    size: "120 x 40 x 75 cm",
    desc: "Meja konsol minimalis dengan rak kisi-kisi (slatted shelf) di bagian bawah. Sangat cocok sebagai meja pajangan di ruang tamu, meja kerja, maupun rak penyimpanan serbaguna.",
    features: [
      "Desain minimalis modern dengan kaki kokoh",
      "Rak kisi bawah untuk sirkulasi udara baik",
      "Sempurna untuk area entryway atau ruang kerja",
      "Tersedia opsi pemesanan mentahan (unfinished)",
    ],
  },
  {
    id: 6,
    name: "Kursi Stool Dingklik Bulat",
    category: "Kustom & Stool",
    image: "/kustom3.jpeg",
    wood: "Kayu Jati & Mahoni Pilihan",
    finishing: "Natural Smooth Varnish / Unfinished",
    size: "Diameter 30 cm, Tinggi 45 cm",
    desc: "Kursi stool dingklik bulat minimalis yang ringan namun sangat kuat. Sangat populer digunakan untuk kursi warung, kursi santai teras, maupun kebutuhan kafe.",
    features: [
      "Dudukan kayu tebal utuh tanpa sambungan tipis",
      "Konstruksi kaki miring (flared legs) ekstra stabil",
      "Ringkas dan mudah dipindahkan ke mana saja",
      "Sambungan pasak kayu tradisional tanpa paku menonjol",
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
    desc: "Rak sudut kayu jati dengan 4 tingkat melengkung (corner shelf). Memanfaatkan sudut ruangan secara maksimal untuk menaruh hiasan, tanaman hias, atau buku.",
    features: [
      "Desain sudut melengkung manis menghemat tempat",
      "Finishing kilap halus mudah dibersihkan",
      "Tiap rak mampu menahan beban pot/buku yang berat",
      "Kaki rak kokoh menempel stabil di sudut dinding",
    ],
  },
  {
    id: 8,
    name: "Set Meja Kursi Belajar",
    category: "Kustom & Stool",
    image: "/kustom.jpeg",
    wood: "Kayu Akasia & Jati Pilihan",
    finishing: "Semi-Gloss Wood Varnish",
    size: "Meja: 60 x 50 x 75 cm, Kursi Standar",
    desc: "Paket kustom meja dan kursi sekolah/belajar dari kayu keras pilihan. Dibuat massal dengan kekuatan tinggi untuk pemakaian jangka panjang di instansi pendidikan atau ruang belajar anak.",
    features: [
      "Konstruksi super kuat tahan benturan harian",
      "Laci meja lapang untuk menaruh buku & alat tulis",
      "Sandaran kursi kokoh tegak ergonomis untuk belajar",
      "Harga khusus untuk pemesanan proyek sekolah/instansi",
    ],
  },
];

const categories = ["Semua", "Kursi & Sofa", "Lemari & Kabinet", "Meja & Konsol", "Kustom & Stool"];

export default function Products() {
  const [selectedCategory, setSelectedCategory] = useState("Semua");
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);

  const filteredProducts = productsData.filter((product) => {
    const matchesCategory =
      selectedCategory === "Semua" || product.category === selectedCategory;
    const matchesSearch = product.name
      .toLowerCase()
      .includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <section id="products" className="py-28 bg-white">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        {/* Header */}
        <div className="text-left max-w-3xl mb-20">
          <span className="text-xs font-bold uppercase tracking-[0.25em] text-wood-primary mb-4 block">
            Katalog Produk
          </span>
          <h2 className="font-serif text-3xl md:text-4xl lg:text-5.5xl font-light tracking-tight text-charcoal-dark leading-tight">
            Karya Pilihan dari <br />
            Workshop Kami.
          </h2>
          <p className="text-zinc-550 font-light leading-relaxed mt-6 max-w-xl text-sm">
            Jelajahi portofolio furnitur standar pilihan kami. Kami juga melayani kustomisasi
            ukuran, jenis kayu, warna finishing, serta material penunjang sesuai keinginan Anda.
          </p>
        </div>

        {/* Filter & Search Bar */}
        <div className="flex flex-col md:flex-row gap-6 justify-between items-center mb-16 pb-4 border-b border-zinc-200/50">
          {/* Category Tabs (Minimalist text underline tabs) */}
          <div className="flex flex-wrap gap-x-6 gap-y-2 justify-start w-full md:w-auto">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`pb-3 text-xs font-bold uppercase tracking-wider transition-all duration-300 border-b-2 -mb-[18px] ${
                  selectedCategory === cat
                    ? "border-charcoal-dark text-charcoal-dark"
                    : "border-transparent text-charcoal-dark/45 hover:text-charcoal-dark"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Search Box (Minimal bottom border) */}
          <div className="relative w-full md:w-72 mt-4 md:mt-0">
            <input
              type="text"
              placeholder="Cari nama produk..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-8 pr-4 py-2 border-b border-zinc-300 bg-transparent text-xs focus:outline-none focus:border-charcoal-dark transition-all font-light"
            />
            <Search className="w-4 h-4 absolute left-1 top-1/2 -translate-y-1/2 text-charcoal-dark/45" />
          </div>
        </div>

        {/* Products Grid */}
        {filteredProducts.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-12">
            {filteredProducts.map((product) => (
              <motion.div
                key={product.id}
                layout
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.5 }}
                className="group flex flex-col h-full"
              >
                {/* Image Section - sharp corners, thin border */}
                <div className="relative aspect-[4/3] w-full bg-zinc-100 overflow-hidden border border-zinc-200/50 mb-5">
                  <Image
                    src={product.image}
                    alt={product.name}
                    fill
                    sizes="(max-width: 768px) 100vw, 30vw"
                    className="object-cover transition-transform duration-700 group-hover:scale-103"
                  />
                  <div className="absolute top-3 left-3 bg-zinc-950/80 text-white text-[9px] font-bold uppercase tracking-wider px-2.5 py-1">
                    {product.category}
                  </div>
                </div>

                {/* Details Section */}
                <div className="flex flex-col flex-grow">
                  <div className="flex justify-between items-start mb-2">
                    <h3 className="font-serif text-lg font-semibold text-charcoal-dark group-hover:text-wood-primary transition-colors duration-300">
                      {product.name}
                    </h3>
                  </div>
                  <p className="text-[10px] text-zinc-400 font-bold uppercase tracking-widest mb-3">
                    {product.wood}
                  </p>
                  <p className="text-zinc-550 text-xs font-light leading-relaxed mb-6 line-clamp-2">
                    {product.desc}
                  </p>

                  {/* CTA (Fine layout link) */}
                  <div className="mt-auto flex items-center justify-end pt-4 border-t border-zinc-200/60">
                    <button
                      onClick={() => setSelectedProduct(product)}
                      className="text-xs uppercase tracking-widest font-bold text-charcoal-dark hover:text-wood-primary border-b border-charcoal-dark/30 hover:border-wood-primary pb-0.5 transition-all duration-300"
                      aria-label="Detail Produk"
                      suppressHydrationWarning
                    >
                      Detail &rarr;
                    </button>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        ) : (
          <div className="text-center py-24 border border-dashed border-zinc-300">
            <p className="text-zinc-550 text-sm font-light">
              Produk yang Anda cari tidak ditemukan. Coba kata kunci lain.
            </p>
          </div>
        )}
      </div>

      {/* Product Detail Modal */}
      <AnimatePresence>
        {selectedProduct && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            {/* Modal Overlay */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedProduct(null)}
              className="absolute inset-0 bg-black/50 backdrop-blur-sm"
            />

            {/* Modal Box (Sharp corners, elegant look) */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 15 }}
              transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
              className="relative w-full max-w-4xl bg-[#ffffff] overflow-hidden shadow-2xl z-10 border border-zinc-200 max-h-[90vh] flex flex-col md:flex-row rounded-none"
            >
              {/* Close Button */}
              <button
                onClick={() => setSelectedProduct(null)}
                className="absolute top-4 right-4 z-20 p-2 bg-black/60 hover:bg-black text-white transition-all rounded-none"
                aria-label="Close modal"
                suppressHydrationWarning
              >
                <X className="w-4 h-4" />
              </button>

              {/* Product Visual */}
              <div className="relative h-64 md:h-auto md:w-1/2 bg-zinc-950 flex-shrink-0">
                <Image
                  src={selectedProduct.image}
                  alt={selectedProduct.name}
                  fill
                  sizes="(max-w-768px) 100vw, 50vw"
                  className="object-cover"
                />
              </div>

              {/* Product Info */}
              <div className="p-8 md:p-10 flex flex-col justify-between overflow-y-auto md:w-1/2">
                <div>
                  <span className="inline-block text-[9px] font-bold uppercase tracking-widest text-wood-primary mb-3">
                    {selectedProduct.category}
                  </span>
                  
                  <h3 className="font-serif text-2xl font-bold text-charcoal-dark mb-2">
                    {selectedProduct.name}
                  </h3>
                  
                  <p className="text-[10px] font-bold text-zinc-400 uppercase tracking-widest mb-6">
                    {selectedProduct.wood}
                  </p>
                  
                  <p className="text-zinc-650 text-xs font-light leading-relaxed mb-6">
                    {selectedProduct.desc}
                  </p>

                  {/* Specifications (Minimalist Table style instead of colored blocks) */}
                  <div className="space-y-3 mb-8 text-xs border-t border-b border-zinc-250 py-4">
                    <div className="flex justify-between">
                      <span className="text-zinc-400">Finishing:</span>
                      <span className="font-medium text-charcoal-dark">
                        {selectedProduct.finishing}
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-zinc-400">Dimensi:</span>
                      <span className="font-medium text-charcoal-dark">
                        {selectedProduct.size}
                      </span>
                    </div>
                  </div>

                  {/* Key Features List */}
                  <h4 className="text-[10px] uppercase tracking-wider font-bold text-charcoal-dark mb-3">
                    Detail Konstruksi:
                  </h4>
                  <ul className="space-y-2 mb-8">
                    {selectedProduct.features.map((feat, idx) => (
                      <li key={idx} className="flex items-start gap-2 text-xs text-zinc-600 font-light">
                        <Check className="w-3.5 h-3.5 text-wood-primary flex-shrink-0 mt-0.5" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* WhatsApp Call to action (Sharp borders) */}
                <a
                  href={`https://wa.me/6285879173751?text=Halo%20Saerah%20Meubel%2C%20saya%20ingin%20bertanya%20detail%20mengenai%20produk%20*${encodeURIComponent(
                    selectedProduct.name
                  )}*`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-3 w-full py-4 bg-zinc-950 hover:bg-zinc-800 text-white text-xs uppercase tracking-widest font-bold transition-all duration-300"
                >
                  <ShoppingBag className="w-4 h-4" />
                  <span>Tanyakan Detail / Pesan</span>
                </a>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}
