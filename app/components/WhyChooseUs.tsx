"use client";
import { useRef } from "react";
import { ShieldCheck, Hammer, Palette, Truck } from "lucide-react";
import { gsap, useGSAP } from "../lib/gsap";

const features = [
  {
    num: "01",
    title: "Bahan Kayu Pilihan",
    desc: "Kayu jati dan mahoni legal perhutani tua dengan pengeringan kiln-dry menyeluruh untuk mencegah susut atau melengkung.",
    Icon: ShieldCheck,
  },
  {
    num: "02",
    title: "Pengrajin Handal",
    desc: "Dikerjakan langsung oleh pemahat dan tukang kayu berpengalaman dengan teknik sambungan purus tradisional yang presisi.",
    Icon: Hammer,
  },
  {
    num: "03",
    title: "Desain Kustom Bebas",
    desc: "Ukuran, bentuk, hingga pilihan finishing satin, gloss, atau matte dapat disesuaikan dengan karakter interior hunian Anda.",
    Icon: Palette,
  },
  {
    num: "04",
    title: "Pengiriman Aman & Bergaransi",
    desc: "Pengemasan menggunakan palet kayu kokoh dan ekspedisi mebel berpengalaman, dengan jaminan perbaikan bila terjadi kendala kirim.",
    Icon: Truck,
  },
];

export default function WhyChooseUs() {
  const ref = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.from(".why-left > *", {
          y: 14,
          autoAlpha: 0,
          duration: 0.55,
          stagger: 0.06,
          ease: "power2.out",
          scrollTrigger: { trigger: ref.current, start: "top 80%" },
        });
        gsap.from(".why-item", {
          y: 16,
          autoAlpha: 0,
          duration: 0.5,
          stagger: 0.07,
          ease: "power2.out",
          scrollTrigger: { trigger: ".why-list", start: "top 82%" },
        });
      });
      return () => mm.revert();
    },
    { scope: ref }
  );

  return (
    <section
      ref={ref}
      id="why-choose-us"
      className="py-20 lg:py-28 bg-cream-bg border-b border-warm-beige"
    >
      <div className="max-w-[1320px] mx-auto px-6 md:px-10">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          <div className="why-left lg:col-span-5 lg:sticky lg:top-28">
            <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-wood-primary">
              Standar Pertukangan
            </p>
            <h2 className="mt-3 font-serif text-[clamp(2rem,4vw,3.15rem)] font-normal tracking-[-0.02em] leading-[1.06] text-charcoal-dark">
              Menjaga nilai di setiap detail proses
            </h2>
            <p className="mt-5 text-[15px] leading-[1.7] text-charcoal-dark/70 max-w-[40ch]">
              Bukan sekadar perabot, melainkan investasi ruang yang tetap kokoh dan bernilai estetis dari tahun ke tahun.
            </p>
            <div className="mt-8 pt-6 border-t border-warm-beige flex items-center gap-3 font-mono text-xs text-charcoal-dark/60">
              <span className="w-2 h-2 rounded-sm bg-wood-primary" />
              Workshop Jepara &amp; Finishing Terkontrol
            </div>
          </div>

          <div className="why-list lg:col-span-7 border-t border-warm-beige">
            {features.map((f) => (
              <div
                key={f.num}
                className="why-item group py-7 border-b border-warm-beige flex items-start gap-5 sm:gap-7"
              >
                <span className="font-mono text-xs text-wood-primary pt-1 tabular-nums shrink-0">
                  {f.num}
                </span>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-3">
                    <h3 className="font-serif text-xl sm:text-2xl font-medium tracking-tight text-charcoal-dark group-hover:text-wood-primary transition-colors">
                      {f.title}
                    </h3>
                  </div>
                  <p className="mt-2 text-sm leading-relaxed text-charcoal-dark/65 max-w-[54ch]">
                    {f.desc}
                  </p>
                </div>
                <span className="w-10 h-10 shrink-0 grid place-items-center rounded-md border border-warm-beige bg-alabaster text-wood-primary group-hover:bg-wood-primary group-hover:text-alabaster group-hover:border-wood-primary transition-colors">
                  <f.Icon className="w-4 h-4" />
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
