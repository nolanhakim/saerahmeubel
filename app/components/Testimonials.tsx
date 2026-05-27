"use client";

import { motion } from "framer-motion";
import { Star } from "lucide-react";

const testimonials = [
  {
    name: "Ibu R. K.",
    location: "Jakarta",
    review:
      "Sangat puas dengan set meja makan Nusantara dari Saerah Meubel. Serat jati alaminya sangat indah dan pengerjaan sambungan kayunya luar biasa rapi. Benar-benar solid, kokoh, dan tebal. Meja ini menjadi pusat perhatian di rumah kami!",
    rating: 5,
  },
  {
    name: "Bpk. H. W.",
    location: "Surabaya",
    review:
      "Pesan sofa jati kustom secara online. Komunikasi tim Saerah sangat kooperatif, mulai dari penentuan sketsa ukuran, pilihan kain linen, hingga foto update proses pengerjaan dikirim berkala. Pengiriman ke Surabaya aman dengan packing palet kayu.",
    rating: 5,
  },
  {
    name: "Ibu M. K.",
    location: "Semarang",
    review:
      "Kamar set jati minimalisnya sangat cantik dan kokoh. Finishing satin-nya sangat halus dan merata. Harganya sangat kompetitif dibandingkan toko furnitur retail mall besar, namun kualitas material kayunya jauh lebih solid.",
    rating: 5,
  },
];

export default function Testimonials() {
  return (
    <section id="testimonials" className="py-28 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        {/* Header */}
        <div className="text-left max-w-3xl mb-20">
          <span className="text-xs font-bold uppercase tracking-[0.25em] text-wood-primary mb-4 block">
            Ulasan Pelanggan
          </span>
          <h2 className="font-serif text-3xl md:text-4xl lg:text-5.5xl font-light tracking-tight text-charcoal-dark leading-tight">
            Ulasan Jujur dari <br />
            Rumah Pelanggan Kami.
          </h2>
          <p className="text-zinc-550 font-light leading-relaxed mt-6 max-w-xl text-sm">
            Kepuasan pelanggan adalah prioritas utama dan tolok ukur kesuksesan pertukangan kami.
            Berikut adalah ulasan dari beberapa pembeli kami.
          </p>
        </div>

        {/* Testimonials Grid (Minimalist Quote Columns - no card frames) */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {testimonials.map((item, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8, delay: idx * 0.15, ease: [0.16, 1, 0.3, 1] }}
              className="flex flex-col justify-between md:border-l md:border-zinc-200 md:pl-8 first:border-l-0 first:pl-0"
            >
              <div>
                {/* Minimal Stars Rating */}
                <div className="flex gap-0.5 mb-6 text-amber-gold">
                  {[...Array(item.rating)].map((_, i) => (
                    <Star key={i} className="w-3.5 h-3.5 fill-current" />
                  ))}
                </div>

                {/* Review Text */}
                <p className="text-zinc-650 text-sm font-light leading-relaxed italic mb-8">
                  &ldquo;{item.review}&rdquo;
                </p>
              </div>

              {/* Client Info */}
              <div className="pt-4 border-t border-zinc-150">
                <h4 className="font-serif text-sm font-bold text-charcoal-dark">
                  {item.name}
                </h4>
                <p className="text-[10px] uppercase tracking-widest text-zinc-450 mt-1">
                  {item.location}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
