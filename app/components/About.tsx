"use client";
import Image from "next/image";
import { useRef } from "react";
import { gsap, useGSAP } from "../lib/gsap";

export default function About() {
  const ref = useRef<HTMLElement>(null);
  useGSAP(() => {
    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      gsap.from(".about-media", { y: 28, autoAlpha: 0, duration: 0.85, ease: "power3.out", scrollTrigger: { trigger: ref.current, start: "top 82%" } });
      gsap.from(".about-copy > *", { y: 18, autoAlpha: 0, duration: 0.6, stagger: 0.07, ease: "power2.out", scrollTrigger: { trigger: ref.current, start: "top 78%" } });
      gsap.from(".about-stat", { y: 16, autoAlpha: 0, duration: 0.5, stagger: 0.08, scrollTrigger: { trigger: ".about-stats", start: "top 88%" } });
    });
    return () => mm.revert();
  }, { scope: ref });

  return (
    <section ref={ref} id="about" className="py-20 lg:py-28 bg-white">
      <div className="max-w-[1280px] mx-auto px-6 md:px-10">
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          <div className="about-media lg:col-span-5 relative">
            <div className="absolute -inset-3 rounded-[24px] bg-parchment hidden sm:block" />
            <div className="relative rounded-[22px] overflow-hidden border border-warm-beige bg-zinc-100 aspect-[5/6] shadow-[0_16px_40px_rgba(23,20,18,0.08)]">
              <Image src="/saerah2.jpeg" alt="Toko Meubel Saerah Sukoharjo" fill sizes="(max-width: 1024px) 100vw, 40vw" className="object-cover" />
              <div className="absolute bottom-3 left-3 right-3 rounded-2xl bg-white/92 backdrop-blur px-4 py-3 flex items-center justify-between gap-3">
                <div>
                  <div className="text-[11px] tracking-widest uppercase font-bold text-wood-primary">Warisan Keluarga</div>
                  <div className="text-sm font-semibold text-charcoal-dark leading-tight">Tradisi pertukangan turun-temurun</div>
                </div>
                <span className="shrink-0 w-8 h-8 grid place-items-center rounded-full bg-wood-primary text-white text-xs font-bold">›</span>
              </div>
            </div>
          </div>

          <div className="about-copy lg:col-span-7 lg:pl-6 flex flex-col">
            <span className="inline-flex w-fit items-center gap-2 text-[11px] font-bold uppercase tracking-[0.18em] text-wood-primary bg-parchment border border-warm-beige rounded-full px-3 py-1">Warisan & Dedikasi</span>
            <h2 className="mt-4 font-serif text-[clamp(1.9rem,4vw,3rem)] font-light tracking-[-0.03em] leading-[1.05] text-charcoal-dark">
              Karya seni kayu terbaik dari tangan <em className="font-semibold text-wood-primary">pengrajin handal.</em>
            </h2>
            <p className="mt-5 text-[15px] leading-relaxed text-charcoal-dark/65 font-light max-w-[60ch]">
              Usaha keluarga yang melestarikan tradisi pertukangan kayu. Kami menyajikan kehangatan serat alami kayu jati dan mahoni pilihan dalam setiap potongan furnitur.
            </p>
            <p className="mt-4 text-[14px] leading-relaxed text-charcoal-dark/60 font-light max-w-[60ch]">
              Seleksi kayu legal perhutani, pengeringan kiln-dry optimal, sambungan purus tradisional — dirancang untuk kekuatan antar generasi.
            </p>

            <div className="about-stats mt-8 grid sm:grid-cols-2 gap-4">
              <div className="about-stat rounded-2xl border border-warm-beige bg-cream-bg p-5">
                <div className="text-[11px] tracking-widest uppercase font-bold text-wood-primary">Bahan Terkurasi</div>
                <p className="mt-2 text-sm leading-relaxed text-charcoal-dark/70">Kayu jati & mahoni legal, pengeringan optimal, verifikasi serat.</p>
              </div>
              <div className="about-stat rounded-2xl border border-warm-beige bg-cream-bg p-5">
                <div className="text-[11px] tracking-widest uppercase font-bold text-wood-primary">Struktur Kokoh</div>
                <p className="mt-2 text-sm leading-relaxed text-charcoal-dark/70">Purus tradisional tanpa paku berlebih — tahan puluhan tahun.</p>
              </div>
            </div>

            <div className="about-stats mt-6 flex flex-wrap gap-3">
              {[
                { v: "8+", l: "Jenis finishing" },
                { v: "100%", l: "Kayu solid" },
              ].map((s) => (
                <div key={s.l} className="about-stat flex-1 min-w-[110px] rounded-2xl bg-charcoal-dark text-cream-bg px-5 py-4 text-center">
                  <div className="font-serif text-2xl font-semibold tracking-tight">{s.v}</div>
                  <div className="text-[11px] tracking-wide text-white/60">{s.l}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
