"use client";

import { motion } from "framer-motion";
import { ArrowRight, Compass } from "lucide-react";

export default function Hero() {
  return (
    <section
      id="home"
      className="relative min-h-screen md:h-screen flex items-center bg-white overflow-hidden"
    >
      {/* Decorative vertical lines for architectural design feel */}
      <div className="absolute inset-y-0 left-1/2 w-[1px] bg-warm-beige/25 hidden md:block" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 w-full pt-28 pb-16 md:py-0 flex flex-col-reverse md:flex-row items-center justify-between gap-12 lg:gap-16">

        {/* Left Column: Typography & CTAs */}
        <div className="w-full md:w-1/2 flex flex-col items-start justify-center z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="flex items-center gap-2 px-3 py-1 bg-warm-beige/40 border border-warm-beige/70 text-[10px] font-bold uppercase tracking-[0.2em] text-wood-primary mb-6"
          >
            <Compass className="w-3.5 h-3.5 animate-spin" style={{ animationDuration: "12s" }} />
            <span>Showroom Sukoharjo</span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="font-serif text-4xl sm:text-5xl md:text-5xl lg:text-[4.25rem] font-light leading-[1.1] tracking-tight text-charcoal-dark mb-6"
          >
            Keindahan Abadi <br />
            Keahlian <span className="font-semibold italic text-wood-primary">Kayu Jati.</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="text-sm md:text-[15px] text-charcoal-dark/70 font-light leading-relaxed max-w-lg mb-10"
          >
            Hadirkan kehangatan serat alami ke dalam hunian Anda dengan furnitur kustom berkualitas tinggi.
            Dirancang secara eksklusif dan dikerjakan penuh dedikasi oleh pengrajin lokal berpengalaman.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto"
          >
            <a
              href="#products"
              className="group flex items-center justify-center gap-3 px-8 py-4 bg-wood-primary hover:bg-wood-dark text-white text-xs uppercase tracking-widest font-bold transition-all duration-300 shadow-md hover:shadow-lg"
            >
              <span>Lihat Produk</span>
              <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
            </a>
            <a
              href="#contact"
              className="flex items-center justify-center gap-2 px-8 py-4 border border-charcoal-dark/20 hover:border-wood-primary hover:text-wood-primary text-charcoal-dark text-xs uppercase tracking-widest font-bold transition-all duration-300"
            >
              <span>Hubungi Kami</span>
            </a>
          </motion.div>

          {/* Features / Details */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 0.4 }}
            className="mt-12 lg:mt-16 flex items-center gap-8 border-t border-warm-beige/65 pt-6 w-full text-xs uppercase tracking-widest text-charcoal-dark/50 font-medium"
          >
            <div>
              <span className="block text-[9px] text-charcoal-dark/40 mb-1">Bahan Baku</span>
              100% Kayu Solid
            </div>
          </motion.div>
        </div>

        {/* Right Column: Visual Frame */}
        <div className="w-full md:w-1/2 flex items-center justify-center">
          <div className="relative w-full max-w-[320px] sm:max-w-[380px] aspect-square">
            {/* Decorative Offset Frame */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1, delay: 0.2 }}
              className="absolute -inset-3 border border-warm-beige/80 translate-x-2 translate-y-2 pointer-events-none"
            />

            {/* Main Image Container */}
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
              className="relative w-full h-full overflow-hidden shadow-xl"
            >
              <img
                src="/saerah.jpeg"
                alt="Saerah Meubel Showroom"
                className="w-full h-full object-cover transition-transform duration-700 hover:scale-105"
              />
              {/* Elegant glass plaque in the corner */}
              <div className="absolute bottom-4 left-4 backdrop-blur-md bg-white/70 border border-white/40 px-4 py-2 flex flex-col shadow-sm">
                <span className="text-[10px] uppercase tracking-widest text-wood-dark font-bold">Saerah Meubel</span>
                <span className="text-[8px] uppercase tracking-widest text-charcoal-dark/70">Showroom Resmi</span>
              </div>
            </motion.div>
          </div>
        </div>

      </div>
    </section>
  );
}

