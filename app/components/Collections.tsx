"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

const collections = [
  {
    title: "Ruang Tamu & Keluarga",
    desc: "Set kursi tamu ukir jati klasik dan bangku teras nyaman untuk kehangatan berkumpul keluarga.",
    image: "/kursi.jpeg",
    link: "#products",
    badge: "Living Room",
  },
  {
    title: "Lemari & Kabinet Pajangan",
    desc: "Lemari pakaian jati ukir bambu dan kabinet minimalis klasik untuk penyimpanan elegan.",
    image: "/lemari.jpeg",
    link: "#products",
    badge: "Wardrobe & Cabinet",
  },
  {
    title: "Meja Konsol & Kerja",
    desc: "Meja konsol serbaguna dan meja kerja minimalis dari kayu jati solid pilihan untuk ruang fungsional.",
    image: "/meja.jpeg",
    link: "#products",
    badge: "Tables & Desks",
  },
  {
    title: "Kustom & Kursi Stool",
    desc: "Kursi sekolah, rak sudut, dan dingklik kayu kustom berkualitas tinggi untuk kebutuhan personal maupun instansi.",
    image: "/kustom.jpeg",
    link: "#products",
    badge: "Bespoke & School",
  },
];

export default function Collections() {
  return (
    <section id="collections" className="py-28 bg-cream-bg border-t border-b border-warm-beige/30">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-20">
          <div className="max-w-xl">
            <span className="text-xs font-bold uppercase tracking-[0.25em] text-wood-primary mb-4 block">
              Inspirasi Ruang
            </span>
            <h2 className="font-serif text-3xl md:text-4xl lg:text-5.5xl font-light tracking-tight text-charcoal-dark leading-tight">
              Koleksi Pilihan untuk <br />
              Setiap Sudut Hunian.
            </h2>
          </div>
          <p className="text-zinc-550 max-w-sm mt-6 md:mt-0 leading-relaxed font-light text-sm">
            Setiap koleksi dirancang secara tematik untuk menciptakan harmoni visual,
            kenyamanan maksimal, dan ketahanan jangka panjang.
          </p>
        </div>

        {/* Collections Grid (Editorial Layout: Text Below Image) */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-16">
          {collections.map((item, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.8, delay: idx * 0.1, ease: [0.16, 1, 0.3, 1] }}
              className="group flex flex-col"
            >
              {/* Image Box - no rounded borders, thin boundary */}
              <div className="relative aspect-[16/10] overflow-hidden bg-zinc-100 border border-zinc-200/50 mb-6">
                <Image
                  src={item.image}
                  alt={item.title}
                  fill
                  sizes="(max-width: 768px) 100vw, 45vw"
                  className="object-cover transition-transform duration-700 ease-out group-hover:scale-103"
                />
              </div>

              {/* Details (Clean Typography below image) */}
              <div className="flex flex-col items-start">
                <span className="text-[10px] uppercase font-bold tracking-[0.2em] text-wood-primary/75 mb-2">
                  {item.badge}
                </span>
                
                <h3 className="font-serif text-xl font-semibold text-charcoal-dark mb-2 flex items-center gap-1.5 group-hover:text-wood-primary transition-colors duration-300">
                  {item.title}
                  <ArrowUpRight className="w-4 h-4 opacity-0 -translate-y-1 translate-x-1 group-hover:opacity-100 group-hover:translate-y-0 group-hover:translate-x-0 transition-all duration-300" />
                </h3>
                
                <p className="text-zinc-600 text-sm font-light leading-relaxed mb-4 max-w-xl">
                  {item.desc}
                </p>
                
                <a
                  href={item.link}
                  className="text-xs uppercase tracking-widest font-bold text-charcoal-dark/75 hover:text-wood-primary border-b border-charcoal-dark/30 hover:border-wood-primary pb-1 transition-all duration-300"
                >
                  Jelajahi Seri
                </a>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
