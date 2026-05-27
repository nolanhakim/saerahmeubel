"use client";

import { motion } from "framer-motion";

const features = [
  {
    num: "01",
    title: "Bahan Kayu Pilihan",
    desc: "Kami menyeleksi langsung kayu jati dan mahoni pilihan berkualitas tinggi secara legal dari perhutani tua, diproses melalui pengeringan kiln-dry menyeluruh.",
  },
  {
    num: "02",
    title: "Pengrajin Handal",
    desc: "Dikerjakan langsung oleh tangan-tangan terampil pemahat dan tukang kayu jepara dengan keahlian presisi tradisional yang telah teruji generasi.",
  },
  {
    num: "03",
    title: "Desain Kustom Bebas",
    desc: "Sesuaikan ukuran, warna finishing (satin, gloss, matte), hingga pilihan material penunjang. Kami mewujudkan konsep spesifik sesuai sketsa Anda.",
  },
  {
    num: "04",
    title: "Pengiriman Aman &amp; Bergaransi",
    desc: "Pengiriman berpalet kayu kokoh menggunakan armada logistik berpengalaman dengan jaminan ganti baru jika terjadi kerusakan di jalan.",
  },
];

export default function WhyChooseUs() {
  return (
    <section id="why-choose-us" className="py-28 bg-cream-bg">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16">
          
          {/* Left Column (5 Columns) - Bold Title and intro */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5 flex flex-col justify-start"
          >
            <span className="text-xs font-bold uppercase tracking-[0.25em] text-wood-primary mb-4 block">
              Keunggulan Kami
            </span>
            <h2 className="font-serif text-3xl md:text-4xl lg:text-5.5xl font-light tracking-tight text-charcoal-dark leading-tight mb-6">
              Menjaga Nilai <br />
              di Setiap <span className="font-semibold italic text-wood-primary">Detail Proses.</span>
            </h2>
            <p className="text-zinc-600 font-light leading-relaxed text-sm max-w-sm">
              Komitmen kami tidak hanya membangun furnitur, tetapi juga memberikan karya seni yang
              bernilai tinggi sebagai investasi jangka panjang di hunian Anda.
            </p>
          </motion.div>

          {/* Right Column (7 Columns) - Vertical List with Serif Numbers */}
          <div className="lg:col-span-7 space-y-12">
            {features.map((item, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.7, delay: idx * 0.1, ease: [0.16, 1, 0.3, 1] }}
                className="grid grid-cols-1 sm:grid-cols-12 gap-4 pb-10 border-b border-zinc-200 last:border-b-0 last:pb-0"
              >
                {/* Number */}
                <div className="sm:col-span-2">
                  <span className="font-serif text-4xl sm:text-5xl font-light text-wood-primary/40">
                    {item.num}
                  </span>
                </div>

                {/* Details */}
                <div className="sm:col-span-10">
                  <h3 className="font-serif text-lg font-bold text-charcoal-dark mb-3">
                    {item.title}
                  </h3>
                  <p className="text-zinc-650 text-xs font-light leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>

        </div>
      </div>
    </section>
  );
}
