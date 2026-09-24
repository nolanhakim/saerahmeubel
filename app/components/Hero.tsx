"use client";
import { useRef } from "react";
import { ArrowRight, Play } from "lucide-react";
import { gsap, useGSAP, ScrollTrigger } from "../lib/gsap";

export default function Hero() {
  const rootRef = useRef<HTMLElement>(null);

  useGSAP(() => {
    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const tl = gsap.timeline({ defaults: { ease: "power3.out" } });
      tl.from(".hero-kicker", { y: 14, autoAlpha: 0, duration: 0.6 }, 0)
        .from(".hero-h1-line", { yPercent: 110, duration: 0.85, stagger: 0.08, ease: "power4.out" }, 0.08)
        .from(".hero-desc", { y: 16, autoAlpha: 0, duration: 0.6 }, 0.45)
        .from(".hero-ctas", { y: 12, autoAlpha: 0, duration: 0.5 }, 0.55)
        .from(".hero-meta", { autoAlpha: 0, duration: 0.6 }, 0.65)
        .from(".hero-card", { y: 28, autoAlpha: 0, duration: 0.9, ease: "power3.out" }, 0.25)
        .from(".hero-frame", { scale: 0.97, autoAlpha: 0, duration: 0.8 }, 0.3);
      gsap.to(".hero-img", {
        yPercent: -6,
        ease: "none",
        scrollTrigger: { trigger: rootRef.current, start: "top top", end: "bottom top", scrub: 0.6 },
      });
      gsap.to(".hero-h1", {
        yPercent: 8,
        ease: "none",
        scrollTrigger: { trigger: rootRef.current, start: "top top", end: "60% top", scrub: true },
      });
    });
    return () => mm.revert();
  }, { scope: rootRef });

  return (
    <section ref={rootRef} id="home" className="relative bg-cream-bg overflow-hidden">
      <div className="absolute inset-0 pointer-events-none opacity-[0.035]" style={{ backgroundImage: "radial-gradient(circle at 1px 1px, #171412 1px, transparent 0)", backgroundSize: "22px 22px" }} />
      <div className="absolute top-0 right-[8%] w-[42%] h-[55%] bg-parchment rounded-[40%_60%_60%_40%/40%_40%_60%_60%] blur-[1px] opacity-60 hidden lg:block" />
      <div className="relative max-w-[1280px] mx-auto px-6 md:px-10 pt-[88px] pb-10 lg:pt-[112px] lg:pb-14">
        <div className="grid lg:grid-cols-[1.05fr_0.95fr] gap-10 lg:gap-8 items-center">
          <div className="min-w-0">
            <div className="hero-kicker inline-flex items-center gap-2 pl-1 pr-3 py-1 rounded-full bg-white border border-warm-beige shadow-sm text-[11px] font-semibold tracking-widest uppercase text-wood-primary mb-6">
              <span className="w-6 h-6 grid place-items-center rounded-full bg-parchment"><span className="w-2 h-2 rounded-full bg-wood-primary animate-pulse" /></span>
              Showroom Sukoharjo
            </div>
            <h1 className="hero-h1 font-serif font-light leading-[0.92] tracking-[-0.04em] text-charcoal-dark text-[clamp(2.4rem,7.5vw,4.75rem)]">
              <span className="block overflow-hidden"><span className="hero-h1-line block">Keindahan Abadi</span></span>
              <span className="block overflow-hidden"><span className="hero-h1-line block font-semibold italic text-wood-primary">Keahlian Kayu Jati.</span></span>
            </h1>
            <p className="hero-desc mt-6 text-[15px] leading-relaxed text-charcoal-dark/65 max-w-[520px] font-light">
              Hadirkan kehangatan serat alami ke dalam hunian Anda dengan furnitur kustom berkualitas tinggi. Dirancang eksklusif, dikerjakan dedikasi pengrajin Jepara.
            </p>
            <div className="hero-ctas mt-8 flex flex-wrap gap-3">
              <a href="#products" className="group inline-flex items-center gap-2 pl-6 pr-1.5 py-1.5 bg-wood-primary hover:bg-wood-dark text-white rounded-full text-sm font-semibold transition-colors">
                Lihat Produk <span className="w-8 h-8 grid place-items-center bg-white text-wood-primary rounded-full group-hover:translate-x-0.5 transition-transform"><ArrowRight className="w-4 h-4" /></span>
              </a>
              <a href="#contact" className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full border border-charcoal-dark/15 hover:border-wood-primary hover:text-wood-primary text-charcoal-dark text-sm font-semibold bg-white/70 backdrop-blur transition-colors">
                <Play className="w-3.5 h-3.5 fill-current" /> Konsultasi Gratis
              </a>
            </div>
            <div className="hero-meta mt-10 flex flex-wrap gap-6 border-t border-warm-beige pt-6">
              {[
                { k: "Bahan", v: "100% Kayu Solid" },
                { k: "Garansi", v: "Konstruksi Purus" },
                { k: "Kustom", v: "Bebas Ukuran & Warna" },
              ].map((s) => (
                <div key={s.k} className="min-w-[120px]">
                  <div className="text-[10px] tracking-[0.18em] uppercase font-bold text-charcoal-dark/40">{s.k}</div>
                  <div className="text-[13px] font-semibold text-charcoal-dark mt-1">{s.v}</div>
                </div>
              ))}
            </div>
          </div>

          <div className="relative lg:pl-6">
            <div className="hero-frame absolute -inset-3 rounded-[28px] border border-warm-beige bg-white/40 hidden sm:block pointer-events-none" />
            <div className="hero-card relative rounded-[24px] overflow-hidden bg-zinc-900 shadow-[0_24px_60px_rgba(23,20,18,0.18)] aspect-[4/4.2] sm:aspect-[4/3.4] lg:aspect-[4/4]">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/saerah.jpeg" alt="Saerah Meubel Showroom" className="hero-img absolute inset-0 w-full h-[118%] -top-[9%] object-cover will-change-transform" />
              <div className="absolute inset-0 bg-gradient-to-t from-charcoal-dark/55 via-transparent to-transparent" />
              <div className="absolute bottom-0 inset-x-0 p-4 sm:p-5 flex items-end justify-between gap-3">
                <div className="rounded-2xl bg-white/95 backdrop-blur px-4 py-3 shadow-lg">
                  <div className="text-[11px] tracking-widest uppercase font-bold text-wood-primary">Saerah Meubel</div>
                  <div className="text-xs font-semibold text-charcoal-dark">Showroom Resmi · Sukoharjo</div>
                  <div className="text-[11px] text-charcoal-dark/60">08.00–17.00 WIB · Setiap hari</div>
                </div>
                <a href="https://maps.app.goo.gl/cWsz2enfPzF3mMxEA" target="_blank" rel="noopener noreferrer" className="hidden sm:inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full bg-white text-charcoal-dark text-xs font-bold shadow-lg hover:bg-parchment transition-colors shrink-0">
                  Buka Maps <ArrowRight className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>
            <div className="mt-3 hidden lg:flex items-center gap-2 text-[11px] tracking-wide text-charcoal-dark/45">
              <span className="w-6 h-px bg-warm-beige" /> Foto: koleksi showroom · kayu jati perhutani
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
