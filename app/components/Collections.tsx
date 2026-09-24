"use client";
import Image from "next/image";
import { useRef } from "react";
import { ArrowUpRight } from "lucide-react";
import { gsap, useGSAP } from "../lib/gsap";

const collections = [
  { title: "Ruang Tamu & Keluarga", desc: "Kursi tamu ukir jati klasik dan bangku teras nyaman untuk kehangatan berkumpul.", image: "/kursi.jpeg", badge: "Living" },
  { title: "Lemari & Kabinet Pajangan", desc: "Lemari ukir bambu dan kabinet minimalis untuk penyimpanan elegan.", image: "/lemari.jpeg", badge: "Wardrobe" },
  { title: "Meja Konsol & Kerja", desc: "Konsol serbaguna dan meja kerja minimalis dari jati solid.", image: "/meja.jpeg", badge: "Tables" },
  { title: "Kustom & Kursi Stool", desc: "Kursi sekolah, rak sudut, dan dingklik kustom untuk personal & instansi.", image: "/kustom.jpeg", badge: "Bespoke" },
];

export default function Collections() {
  const ref = useRef<HTMLElement>(null);
  useGSAP(() => {
    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      gsap.from(".coll-head > *", { y: 16, autoAlpha: 0, duration: 0.6, stagger: 0.08, ease: "power2.out", scrollTrigger: { trigger: ref.current, start: "top 80%" } });
      gsap.from(".coll-card", { y: 22, autoAlpha: 0, duration: 0.6, stagger: 0.08, ease: "power2.out", scrollTrigger: { trigger: ".coll-grid", start: "top 82%" } });
    });
    return () => mm.revert();
  }, { scope: ref });

  return (
    <section ref={ref} id="collections" className="py-20 lg:py-28 bg-cream-bg border-y border-warm-beige/70">
      <div className="max-w-[1280px] mx-auto px-6 md:px-10">
        <div className="coll-head flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div>
            <span className="inline-flex text-[11px] font-bold uppercase tracking-[0.18em] text-wood-primary bg-white border border-warm-beige rounded-full px-3 py-1">Inspirasi Ruang</span>
            <h2 className="mt-4 font-serif text-[clamp(1.9rem,4vw,3rem)] font-light tracking-[-0.03em] leading-[1.05] text-charcoal-dark">Koleksi pilihan untuk<br />setiap sudut hunian.</h2>
          </div>
          <p className="max-w-[36ch] text-sm leading-relaxed text-charcoal-dark/60 font-light">Dirancang tematik untuk harmoni visual, kenyamanan maksimal, dan ketahanan jangka panjang.</p>
        </div>

        <div className="coll-grid grid md:grid-cols-2 gap-6 lg:gap-7">
          {collections.map((item) => (
            <a key={item.title} href="#products" className="coll-card group relative overflow-hidden rounded-[22px] bg-white border border-warm-beige shadow-[0_8px_24px_rgba(23,20,18,0.06)] hover:shadow-[0_16px_40px_rgba(23,20,18,0.10)] transition-shadow">
              <div className="relative aspect-[16/10] overflow-hidden">
                <Image src={item.image} alt={item.title} fill sizes="(max-width: 768px) 100vw, 50vw" className="object-cover group-hover:scale-[1.03] transition-transform duration-700 ease-out" />
                <span className="absolute top-3 left-3 text-[10px] font-bold tracking-widest uppercase bg-white/90 backdrop-blur px-2.5 py-1 rounded-full border border-warm-beige">{item.badge}</span>
                <span className="absolute top-3 right-3 w-8 h-8 grid place-items-center rounded-full bg-white text-charcoal-dark shadow group-hover:bg-wood-primary group-hover:text-white transition-colors"><ArrowUpRight className="w-4 h-4" /></span>
              </div>
              <div className="p-5 lg:p-6">
                <h3 className="font-serif text-[18px] font-semibold tracking-tight text-charcoal-dark group-hover:text-wood-primary transition-colors">{item.title}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-charcoal-dark/60 font-light">{item.desc}</p>
                <span className="mt-4 inline-flex text-xs font-bold tracking-widest uppercase text-charcoal-dark/70 group-hover:text-wood-primary border-b border-charcoal-dark/20 group-hover:border-wood-primary pb-0.5 transition-colors">Jelajahi Seri →</span>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
