"use client";
import { useState, useRef } from "react";
import { MapPin, Phone, Clock, Send } from "lucide-react";
import { gsap, useGSAP } from "../lib/gsap";

export default function Contact() {
  const [form, setForm] = useState({
    name: "",
    phone: "",
    category: "Ruang Tamu",
    message: "",
  });
  const [sent, setSent] = useState(false);
  const ref = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.from(".contact-left > *", {
          y: 14,
          autoAlpha: 0,
          duration: 0.55,
          stagger: 0.06,
          ease: "power2.out",
          scrollTrigger: { trigger: ref.current, start: "top 80%" },
        });
        gsap.from(".contact-form", {
          y: 18,
          autoAlpha: 0,
          duration: 0.6,
          ease: "power2.out",
          scrollTrigger: { trigger: ".contact-form", start: "top 85%" },
        });
      });
      return () => mm.revert();
    },
    { scope: ref }
  );

  const onChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >
  ) => setForm((p) => ({ ...p, [e.target.name]: e.target.value }));

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSent(true);
    const text = `Halo Saerah Meubel, saya *${form.name}* (${form.phone}). Kategori *${form.category}*.\n\nDetail:\n${form.message}`;
    const url = `https://wa.me/6285879173751?text=${encodeURIComponent(text)}`;
    setTimeout(() => {
      window.open(url, "_blank", "noopener,noreferrer");
      setSent(false);
    }, 500);
  };

  return (
    <section
      ref={ref}
      id="contact"
      className="py-20 lg:py-28 bg-cream-bg"
    >
      <div className="max-w-[1320px] mx-auto px-6 md:px-10">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          <div className="contact-left lg:col-span-5">
            <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-wood-primary">
              Hubungi Kami
            </p>
            <h2 className="mt-3 font-serif text-[clamp(2rem,4vw,3.15rem)] font-normal tracking-[-0.02em] leading-[1.06] text-charcoal-dark">
              Mari diskusikan rencana hunian Anda
            </h2>
            <p className="mt-4 text-[15px] leading-relaxed text-charcoal-dark/70 max-w-[38ch]">
              Punya sketsa ukuran atau butuh rekomendasi jenis kayu dan finishing? Konsultasikan langsung dengan tim kami tanpa biaya.
            </p>

            <div className="mt-8 border-t border-warm-beige">
              {[
                {
                  Icon: MapPin,
                  title: "Showroom Resmi",
                  desc: "Jl. Dr. Muwardi No. 19–29, Gayam, Sukoharjo, Jawa Tengah 57514",
                },
                {
                  Icon: Phone,
                  title: "WhatsApp Bisnis",
                  desc: "+62 858-7917-3751",
                },
                {
                  Icon: Clock,
                  title: "Jam Operasional",
                  desc: "Setiap Hari, 08.00–17.00 WIB",
                },
              ].map((r) => (
                <div
                  key={r.title}
                  className="py-4 border-b border-warm-beige flex items-start gap-4"
                >
                  <span className="w-9 h-9 shrink-0 grid place-items-center rounded-md bg-alabaster border border-warm-beige text-wood-primary">
                    <r.Icon className="w-4 h-4" />
                  </span>
                  <div>
                    <div className="font-mono text-[10px] font-medium tracking-[0.12em] uppercase text-charcoal-dark/55">
                      {r.title}
                    </div>
                    <div className="text-sm font-medium text-charcoal-dark mt-1 leading-relaxed">
                      {r.desc}
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <a
              href="https://maps.app.goo.gl/cWsz2enfPzF3mMxEA"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 inline-flex w-full items-center justify-between rounded-md bg-charcoal-dark text-alabaster px-5 py-3.5 hover:bg-wood-primary transition-colors"
            >
              <span className="text-sm font-semibold">Buka Lokasi di Google Maps</span>
            </a>
          </div>

          <div className="contact-form lg:col-span-7">
            <div className="rounded-xl bg-alabaster border border-warm-beige p-6 sm:p-8 lg:p-10">
              <h3 className="font-serif text-2xl font-medium tracking-tight text-charcoal-dark">
                Kirim detail kustomisasi
              </h3>
              <p className="text-sm text-charcoal-dark/60 mt-1.5">
                Pesan Anda akan diformat otomatis ke WhatsApp kami untuk respon cepat.
              </p>

              <form onSubmit={onSubmit} className="mt-7 space-y-5">
                <div className="grid sm:grid-cols-2 gap-4">
                  <label className="flex flex-col gap-1.5">
                    <span className="font-mono text-[11px] tracking-[0.1em] uppercase text-charcoal-dark/65">
                      Nama Lengkap
                    </span>
                    <input
                      name="name"
                      required
                      value={form.name}
                      onChange={onChange}
                      placeholder="Nama Anda"
                      className="px-4 py-3 rounded-md border border-warm-beige bg-cream-bg text-sm text-charcoal-dark placeholder:text-charcoal-dark/40 focus:outline-none focus:border-wood-primary focus:bg-alabaster transition-colors"
                    />
                  </label>
                  <label className="flex flex-col gap-1.5">
                    <span className="font-mono text-[11px] tracking-[0.1em] uppercase text-charcoal-dark/65">
                      Nomor WhatsApp
                    </span>
                    <input
                      name="phone"
                      type="tel"
                      required
                      value={form.phone}
                      onChange={onChange}
                      placeholder="08xx xxxx xxxx"
                      className="px-4 py-3 rounded-md border border-warm-beige bg-cream-bg text-sm text-charcoal-dark placeholder:text-charcoal-dark/40 focus:outline-none focus:border-wood-primary focus:bg-alabaster transition-colors"
                    />
                  </label>
                </div>

                <label className="flex flex-col gap-1.5">
                  <span className="font-mono text-[11px] tracking-[0.1em] uppercase text-charcoal-dark/65">
                    Kategori Furnitur
                  </span>
                  <select
                    name="category"
                    value={form.category}
                    onChange={onChange}
                    className="px-4 py-3 rounded-md border border-warm-beige bg-cream-bg text-sm text-charcoal-dark focus:outline-none focus:border-wood-primary focus:bg-alabaster transition-colors"
                  >
                    <option>Ruang Tamu</option>
                    <option>Ruang Makan</option>
                    <option>Kamar Tidur</option>
                    <option>Kabinet &amp; Rak</option>
                    <option>Furnitur Kustom Lainnya</option>
                  </select>
                </label>

                <label className="flex flex-col gap-1.5">
                  <span className="font-mono text-[11px] tracking-[0.1em] uppercase text-charcoal-dark/65">
                    Detail Ukuran, Kayu, atau Pertanyaan
                  </span>
                  <textarea
                    name="message"
                    required
                    rows={4}
                    value={form.message}
                    onChange={onChange}
                    placeholder="Contoh: Meja makan jati ukuran 180 x 90 cm dengan finishing natural satin..."
                    className="px-4 py-3 rounded-md border border-warm-beige bg-cream-bg text-sm text-charcoal-dark placeholder:text-charcoal-dark/40 focus:outline-none focus:border-wood-primary focus:bg-alabaster transition-colors resize-none"
                  />
                </label>

                <button
                  type="submit"
                  disabled={sent}
                  className="w-full inline-flex items-center justify-center gap-2 py-3.5 rounded-md bg-wood-primary hover:bg-wood-dark text-alabaster text-sm font-semibold transition-colors disabled:opacity-60"
                >
                  <Send className="w-4 h-4" />
                  {sent ? "Membuka WhatsApp..." : "Kirim Pesan via WhatsApp"}
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
