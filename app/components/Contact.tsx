"use client";
import { useState, useRef } from "react";
import { MapPin, Phone, Clock, Send } from "lucide-react";
import { gsap, useGSAP } from "../lib/gsap";

export default function Contact() {
  const [form, setForm] = useState({ name: "", phone: "", category: "Ruang Tamu", message: "" });
  const [sent, setSent] = useState(false);
  const ref = useRef<HTMLElement>(null);

  useGSAP(() => {
    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      gsap.from(".contact-left > *", { y: 16, autoAlpha: 0, duration: 0.55, stagger: 0.06, ease: "power2.out", scrollTrigger: { trigger: ref.current, start: "top 80%" } });
      gsap.from(".contact-form", { y: 20, autoAlpha: 0, duration: 0.6, ease: "power2.out", scrollTrigger: { trigger: ".contact-form", start: "top 85%" } });
    });
    return () => mm.revert();
  }, { scope: ref });

  const onChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => setForm((p) => ({ ...p, [e.target.name]: e.target.value }));
  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSent(true);
    const text = `Halo Saerah Meubel, saya *${form.name}* (${form.phone}). Kategori *${form.category}*.\n\nDetail:\n${form.message}`;
    const url = `https://wa.me/6285879173751?text=${encodeURIComponent(text)}`;
    setTimeout(() => { window.open(url, "_blank"); setSent(false); }, 700);
  };

  return (
    <section ref={ref} id="contact" className="py-20 lg:py-28 bg-cream-bg border-t border-warm-beige/70">
      <div className="max-w-[1280px] mx-auto px-6 md:px-10">
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-12">
          <div className="contact-left lg:col-span-5">
            <span className="inline-flex text-[11px] font-bold uppercase tracking-[0.18em] text-wood-primary bg-white border border-warm-beige rounded-full px-3 py-1">Hubungi Kami</span>
            <h2 className="mt-4 font-serif text-[clamp(1.9rem,4vw,3rem)] font-light tracking-[-0.03em] leading-[1.05] text-charcoal-dark">Mari diskusikan<br />rencana <em className="font-semibold text-wood-primary">hunian Anda.</em></h2>
            <p className="mt-4 text-sm leading-relaxed text-charcoal-dark/60 font-light max-w-[36ch]">Punya sketsa atau butuh rekomendasi material? Konsultasi gratis.</p>
            <div className="mt-8 space-y-4">
              {[
                { Icon: MapPin, title: "Showroom", desc: "Jl. Dr. Muwardi No.19-29, Gayam, Sukoharjo, Jawa Tengah 57514" },
                { Icon: Phone, title: "WhatsApp Bisnis", desc: "+62 858-7917-3751" },
                { Icon: Clock, title: "Jam Operasional", desc: "Setiap Hari · 08:00–17:00 WIB" },
              ].map((r) => (
                <div key={r.title} className="flex gap-3 rounded-2xl bg-white border border-warm-beige p-4">
                  <span className="w-9 h-9 shrink-0 grid place-items-center rounded-full bg-parchment border border-warm-beige text-wood-primary"><r.Icon className="w-4 h-4" /></span>
                  <div><div className="text-xs font-bold tracking-wide uppercase text-charcoal-dark">{r.title}</div><div className="text-sm text-charcoal-dark/60 mt-1 leading-relaxed">{r.desc}</div></div>
                </div>
              ))}
            </div>
            <a href="https://maps.app.goo.gl/cWsz2enfPzF3mMxEA" target="_blank" rel="noopener noreferrer" className="mt-4 flex items-center justify-between rounded-2xl bg-charcoal-dark text-white px-5 py-4 hover:bg-black transition-colors">
              <span className="text-sm font-semibold">Buka Google Maps</span><MapPin className="w-4 h-4 opacity-70" />
            </a>
          </div>

          <div className="contact-form lg:col-span-7">
            <div className="rounded-[24px] bg-white border border-warm-beige shadow-[0_16px_40px_rgba(23,20,18,0.06)] p-6 lg:p-8">
              <h3 className="font-serif text-xl font-semibold tracking-tight text-charcoal-dark">Kirim pesan kustomisasi</h3>
              <p className="text-sm text-charcoal-dark/55 mt-1">Form terformat langsung ke WhatsApp.</p>
              <form onSubmit={onSubmit} className="mt-6 space-y-5">
                <div className="grid sm:grid-cols-2 gap-4">
                  <label className="flex flex-col gap-1.5"><span className="text-[11px] font-bold tracking-widest uppercase text-charcoal-dark/60">Nama Lengkap</span><input name="name" required value={form.name} onChange={onChange} placeholder="Nama Anda" className="px-4 py-3 rounded-xl border border-warm-beige bg-cream-bg text-sm focus:outline-none focus:border-wood-primary focus:bg-white transition-colors" /></label>
                  <label className="flex flex-col gap-1.5"><span className="text-[11px] font-bold tracking-widest uppercase text-charcoal-dark/60">WhatsApp / Telp</span><input name="phone" type="tel" required value={form.phone} onChange={onChange} placeholder="08xx xxxx xxxx" className="px-4 py-3 rounded-xl border border-warm-beige bg-cream-bg text-sm focus:outline-none focus:border-wood-primary focus:bg-white transition-colors" /></label>
                </div>
                <label className="flex flex-col gap-1.5"><span className="text-[11px] font-bold tracking-widest uppercase text-charcoal-dark/60">Kategori Furnitur</span><select name="category" value={form.category} onChange={onChange} className="px-4 py-3 rounded-xl border border-warm-beige bg-cream-bg text-sm focus:outline-none focus:border-wood-primary focus:bg-white transition-colors"><option>Ruang Tamu</option><option>Ruang Makan</option><option>Kamar Tidur</option><option>Kabinet & Rak</option><option>Furnitur Kustom Lainnya</option></select></label>
                <label className="flex flex-col gap-1.5"><span className="text-[11px] font-bold tracking-widest uppercase text-charcoal-dark/60">Detail Kustom / Pertanyaan</span><textarea name="message" required rows={4} value={form.message} onChange={onChange} placeholder="Ukuran, desain, jenis kayu, warna finishing…" className="px-4 py-3 rounded-xl border border-warm-beige bg-cream-bg text-sm focus:outline-none focus:border-wood-primary focus:bg-white transition-colors resize-none" /></label>
                <button type="submit" disabled={sent} className="w-full inline-flex items-center justify-center gap-2 py-4 rounded-full bg-wood-primary hover:bg-wood-dark text-white text-sm font-bold transition-colors disabled:opacity-60">
                  <Send className="w-4 h-4" />{sent ? "Membuka WhatsApp…" : "Kirim ke WhatsApp"}
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
