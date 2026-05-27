"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { MapPin, Phone, Clock, Send, MessageSquare } from "lucide-react";

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    category: "Ruang Tamu",
    message: "",
  });

  const [submitted, setSubmitted] = useState(false);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);

    // Format WhatsApp message text
    const text = `Halo Saerah Meubel, nama saya *${formData.name}* (No. Telp: ${formData.phone}). 
Saya tertarik berkonsultasi mengenai furnitur kategori *${formData.category}*.

*Detail Permintaan/Kustomisasi:*
${formData.message}`;

    const encodedText = encodeURIComponent(text);
    const whatsappUrl = `https://wa.me/6285879173751?text=${encodedText}`;

    // Redirect to WhatsApp
    setTimeout(() => {
      window.open(whatsappUrl, "_blank");
      setSubmitted(false);
    }, 800);
  };

  return (
    <section id="contact" className="py-28 bg-cream-bg">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-20">
          
          {/* Info Side (5 Columns) */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5 flex flex-col justify-between"
          >
            <div>
              <span className="text-xs font-bold uppercase tracking-[0.25em] text-wood-primary mb-4 block">
                Hubungi Kami
              </span>
              <h2 className="font-serif text-3xl md:text-4xl lg:text-5.5xl font-light tracking-tight text-charcoal-dark leading-tight mb-8">
                Mari Diskusikan <br />
                Rencana Ruang <span className="font-semibold italic text-wood-primary">Hunian Anda.</span>
              </h2>
              <p className="text-zinc-600 font-light leading-relaxed text-sm mb-12 max-w-sm">
                Apakah Anda memiliki desain kustom sendiri, sketsa kasar, atau butuh
                rekomendasi material kayu terbaik? Konsultasikan ide Anda secara gratis
                dengan kami.
              </p>

              {/* Info Items (Minimalist lines, no boxes) */}
              <div className="space-y-8 border-t border-zinc-200 pt-8">
                <div className="flex gap-4">
                  <MapPin className="w-4 h-4 text-wood-primary flex-shrink-0 mt-1" />
                  <div>
                    <h4 className="text-xs font-bold uppercase tracking-wider text-charcoal-dark">Showroom</h4>
                    <p className="text-xs text-zinc-550 mt-1.5 leading-relaxed font-light">
                      Jl. Dr. Muwardi No.19-29, Larangan Wetan, Gayam, Kec. Sukoharjo, Kabupaten Sukoharjo, Jawa Tengah 57514
                    </p>
                  </div>
                </div>

                <div className="flex gap-4">
                  <Phone className="w-4 h-4 text-wood-primary flex-shrink-0 mt-1" />
                  <div>
                    <h4 className="text-xs font-bold uppercase tracking-wider text-charcoal-dark">WhatsApp Bisnis</h4>
                    <p className="text-xs text-zinc-550 mt-1.5 font-light">
                      +62 858-7917-3751
                    </p>
                  </div>
                </div>

                <div className="flex gap-4">
                  <Clock className="w-4 h-4 text-wood-primary flex-shrink-0 mt-1" />
                  <div>
                    <h4 className="text-xs font-bold uppercase tracking-wider text-charcoal-dark">Jam Operasional</h4>
                    <p className="text-xs text-zinc-550 mt-1.5 font-light">
                      Setiap Hari : 08:00 - 17:00 WIB
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Map Preview Card - minimalist thin outline */}
            <div className="relative h-44 mt-12 border border-zinc-300 bg-zinc-200 overflow-hidden rounded-none">
              <div className="absolute inset-0 bg-zinc-300 flex items-center justify-center">
                <div className="text-center p-4">
                  <MapPin className="w-6 h-6 text-wood-primary mx-auto mb-2" />
                  <span className="text-xs font-bold uppercase tracking-wider text-charcoal-dark block">Saerah Meubel</span>
                  <a 
                    href="https://maps.app.goo.gl/cWsz2enfPzF3mMxEA" 
                    target="_blank" 
                    rel="noopener noreferrer" 
                    className="text-[10px] uppercase tracking-widest text-wood-primary hover:underline font-bold mt-2 inline-block"
                  >
                    Buka Google Maps &rarr;
                  </a>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Form Side (7 Columns) - Minimal borderless box, lines inputs */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7 flex flex-col justify-start"
          >
            <h3 className="font-serif text-2xl font-semibold text-charcoal-dark mb-2">
              Kirim Pesan Kustomisasi
            </h3>
            <p className="text-xs text-zinc-500 mb-10 font-light">
              Lengkapi formulir di bawah ini untuk memulai konsultasi WhatsApp terformat.
            </p>

            <form onSubmit={handleSubmit} className="space-y-8">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
                {/* Name */}
                <div className="flex flex-col gap-1.5">
                  <label htmlFor="name" className="text-[10px] font-bold uppercase tracking-widest text-charcoal-dark/70">
                    Nama Lengkap
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    required
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="Nama Anda"
                    className="px-0 py-3 border-b border-zinc-300 bg-transparent text-sm focus:outline-none focus:border-charcoal-dark transition-all font-light rounded-none"
                    suppressHydrationWarning
                  />
                </div>

                {/* Phone */}
                <div className="flex flex-col gap-1.5">
                  <label htmlFor="phone" className="text-[10px] font-bold uppercase tracking-widest text-charcoal-dark/70">
                    Nomor WhatsApp / Telp
                  </label>
                  <input
                    type="tel"
                    id="phone"
                    name="phone"
                    required
                    value={formData.phone}
                    onChange={handleChange}
                    placeholder="Nomor Telepon Anda"
                    className="px-0 py-3 border-b border-zinc-300 bg-transparent text-sm focus:outline-none focus:border-charcoal-dark transition-all font-light rounded-none"
                    suppressHydrationWarning
                  />
                </div>
              </div>

              {/* Category */}
              <div className="flex flex-col gap-1.5">
                <label htmlFor="category" className="text-[10px] font-bold uppercase tracking-widest text-charcoal-dark/70">
                  Kategori Furnitur
                </label>
                <select
                  id="category"
                  name="category"
                  value={formData.category}
                  onChange={handleChange}
                  className="px-0 py-3 border-b border-zinc-300 bg-transparent text-sm focus:outline-none focus:border-charcoal-dark transition-all font-light rounded-none"
                  suppressHydrationWarning
                >
                  <option value="Ruang Tamu">Ruang Tamu (Sofa, Coffee Table, TV Cabinet)</option>
                  <option value="Ruang Makan">Ruang Makan (Meja Makan Set, Kursi Makan)</option>
                  <option value="Kamar Tidur">Kamar Tidur (Tempat Tidur, Nakas, Wardrobe)</option>
                  <option value="Kabinet &amp; Rak">Kabinet &amp; Rak (Buffet, Rak Buku, Credenza)</option>
                  <option value="Furnitur Kustom Lainnya">Furnitur Kustom Lainnya (Bespoke Project)</option>
                </select>
              </div>

              {/* Message */}
              <div className="flex flex-col gap-1.5">
                <label htmlFor="message" className="text-[10px] font-bold uppercase tracking-widest text-charcoal-dark/70">
                  Detail Kustom / Pertanyaan
                </label>
                <textarea
                  id="message"
                  name="message"
                  required
                  rows={4}
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Jelaskan kebutuhan kustom Anda (ukuran, desain kustom, jenis kayu jati/mahoni, warna finishing, dll.)"
                  className="px-0 py-3 border-b border-zinc-300 bg-transparent text-sm focus:outline-none focus:border-charcoal-dark transition-all font-light rounded-none resize-none"
                  suppressHydrationWarning
                />
              </div>

              {/* Submit Button (Editorial Sharp styled block) */}
              <button
                type="submit"
                disabled={submitted}
                className="flex items-center justify-center gap-3 w-full py-4 bg-zinc-950 hover:bg-zinc-800 text-white text-xs uppercase tracking-widest font-bold transition-all duration-300 rounded-none disabled:opacity-50 disabled:cursor-not-allowed"
                suppressHydrationWarning
              >
                {submitted ? (
                  <>
                    <MessageSquare className="w-4 h-4 animate-pulse" />
                    <span>Membuka WhatsApp...</span>
                  </>
                ) : (
                  <>
                    <Send className="w-4 h-4" />
                    <span>Kirim ke WhatsApp</span>
                  </>
                )}
              </button>
            </form>
          </motion.div>
          
        </div>
      </div>
    </section>
  );
}
