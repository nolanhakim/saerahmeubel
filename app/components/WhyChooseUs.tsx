"use client";
import { useRef } from "react";
import { ShieldCheck, Hammer, Palette, Truck } from "lucide-react";
import { gsap, useGSAP } from "../lib/gsap";

const features = [
  { num: "01", title: "Bahan Kayu Pilihan", desc: "Jati & mahoni legal perhutani tua, kiln-dry menyeluruh.", Icon: ShieldCheck },
  { num: "02", title: "Pengrajin Handal", desc: "Pemahat & tukang Jepara presisi tradisional turun-temurun.", Icon: Hammer },
  { num: "03", title: "Desain Kustom Bebas", desc: "Ukuran, finishing satin/gloss/matte, material penunjang bebas.", Icon: Palette },
  { num: "04", title: "Pengiriman Aman & Bergaransi", desc: "Palet kayu kokoh, logistik berpengalaman, ganti baru jika rusak.", Icon: Truck },
];

export default function WhyChooseUs() {
  const ref = useRef<HTMLElement>(null);
  useGSAP(() => {
    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      gsap.from(".why-left > *", { y: 16, autoAlpha: 0, duration: 0.6, stagger: 0.07, ease: "power2.out", scrollTrigger: { trigger: ref.current, start: "top 80%" } });
      gsap.from(".why-item", { y: 18, autoAlpha: 0, duration: 0.5, stagger: 0.07, ease: "power2.out", scrollTrigger: { trigger: ".why-list", start: "top 82%" } });
    });
    return () => mm.revert();
  }, { scope: ref });

  return (
    <section ref={ref} id="why-choose-us" className="py-20 lg:py-28 bg-cream-bg border-t border-warm-beige/70">
      <div className="max-w-[1280px] mx-auto px-6 md:px-10">
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-12">
          <div className="why-left lg:col-span-5">
            <span className="inline-flex text-[11px] font-bold uppercase tracking-[0.18em] text-wood-primary bg-white border border-warm-beige rounded-full px-3 py-1">Keunggulan Kami</span>
            <h2 className="mt-4 font-serif text-[clamp(1.9rem,4vw,3rem)] font-light tracking-[-0.03em] leading-[1.05] text-charcoal-dark">Menjaga nilai<br />di setiap <em className="font-semibold text-wood-primary">detail proses.</em></h2>
            <p className="mt-4 text-sm leading-relaxed text-charcoal-dark/60 font-light max-w-[36ch]">Bukan sekadar furnitur — karya seni bernilai investasi jangka panjang untuk hunian Anda.</p>
            <div className="mt-6 hidden lg:block h-px bg-warm-beige" />
            <div className="mt-6 inline-flex items-center gap-2 text-xs font-semibold text-charcoal-dark/60">
              <span className="w-2 h-2 rounded-full bg-wood-primary" /> Workshop Jepara · finishing premium
            </div>
          </div>
          <div className="why-list lg:col-span-7 grid sm:grid-cols-2 gap-4">
            {features.map((f) => (
              <div key={f.num} className="why-item group rounded-[20px] bg-white border border-warm-beige p-6 hover:shadow-[0_12px_32px_rgba(23,20,18,0.08)] hover:border-charcoal-dark/10 transition-all">
                <div className="flex items-start justify-between gap-4">
                  <span className="w-9 h-9 grid place-items-center rounded-full bg-parchment border border-warm-beige text-wood-primary"><f.Icon className="w-4 h-4" /></span>
                  <span className="font-serif text-3xl font-light tracking-tight text-wood-primary/20 group-hover:text-wood-primary/30 transition-colors">{f.num}</span>
                </div>
                <h3 className="mt-4 font-serif text-[16px] font-bold tracking-tight text-charcoal-dark">{f.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-charcoal-dark/60">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
