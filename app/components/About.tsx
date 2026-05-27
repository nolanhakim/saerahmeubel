"use client";

import Image from "next/image";
import { motion } from "framer-motion";

export default function About() {
  return (
    <section id="about" className="py-28 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
          
          {/* Visual Side (5 Columns) */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5 relative"
          >
            {/* Minimalist image wrapper - sharp corners, elegant border */}
            <div className="relative z-10 overflow-hidden border border-zinc-200 aspect-[5/6] w-full">
              <Image
                src="/saerah2.jpeg"
                alt="Toko Meubel Saerah Sukoharjo"
                fill
                sizes="(max-width: 768px) 100vw, 40vw"
                className="object-cover transition-transform duration-700 hover:scale-103"
              />
            </div>
            {/* Staggered outline design accent */}
            <div className="absolute -bottom-4 -right-4 md:-bottom-6 md:-right-6 w-full h-full border border-zinc-300 -z-10" />
          </motion.div>

          {/* Narrative Side (7 Columns) */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7 flex flex-col pl-0 lg:pl-8"
          >
            <span className="text-xs font-bold uppercase tracking-[0.25em] text-wood-primary mb-4">
              Warisan &amp; Dedikasi
            </span>
            <h2 className="font-serif text-3xl md:text-4xl lg:text-5.5xl font-light tracking-tight text-charcoal-dark mb-8 leading-tight">
              Karya Seni Kayu Terbaik <br />
              dari Tangan <span className="font-semibold italic text-wood-primary">Pengrajin Handal.</span>
            </h2>
            <p className="text-zinc-650 leading-relaxed mb-6 font-light text-sm">
              Saerah Meubel merupakan usaha keluarga turun-temurun yang melestarikan tradisi
              pertukangan kayu. Kami berkomitmen untuk menyajikan kehangatan serat alami kayu jati
              dan mahoni pilihan dalam setiap potongan furnitur yang kami ciptakan.
            </p>
            <p className="text-zinc-650 leading-relaxed mb-10 font-light text-sm">
              Kami menyeleksi langsung kayu pilihan berkualitas tinggi, memprosesnya dengan
              ketelitian tingkat tinggi bersama pengrajin handal, serta menggunakan teknik
              sambungan purus tradisional demi menghasilkan kekuatan struktur yang tahan lama.
            </p>

            {/* Editorial highlights instead of checkmarks */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 border-t border-zinc-200 pt-8 mt-4">
              <div>
                <h4 className="text-xs font-bold uppercase tracking-wider text-charcoal-dark mb-2">
                  Bahan Terkurasi
                </h4>
                <p className="text-xs text-zinc-550 font-light leading-relaxed">
                  Hanya menggunakan kayu jati dan mahoni pilihan legal dengan proses pengeringan optimal.
                </p>
              </div>
              <div>
                <h4 className="text-xs font-bold uppercase tracking-wider text-charcoal-dark mb-2">
                  Struktur Kokoh
                </h4>
                <p className="text-xs text-zinc-550 font-light leading-relaxed">
                  Metode sambungan purus tradisional tanpa paku berlebih demi ketahanan antar generasi.
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
