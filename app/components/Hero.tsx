"use client";
import { useRef } from "react";
import { MapPin } from "lucide-react";
import { gsap, useGSAP } from "../lib/gsap";

export default function Hero() {
  const rootRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const tl = gsap.timeline({ defaults: { ease: "power3.out" } });
        tl.from(".hero-kicker", { y: 12, autoAlpha: 0, duration: 0.55 }, 0)
          .from(".hero-h1-line", { yPercent: 105, duration: 0.85, stagger: 0.08, ease: "power4.out" }, 0.06)
          .from(".hero-desc", { y: 14, autoAlpha: 0, duration: 0.55 }, 0.35)
          .from(".hero-ctas", { y: 12, autoAlpha: 0, duration: 0.5 }, 0.45)
          .from(".hero-meta", { autoAlpha: 0, duration: 0.55 }, 0.55)
          .from(".hero-card", { y: 24, autoAlpha: 0, duration: 0.85, ease: "power3.out" }, 0.2);

        gsap.to(".hero-img", {
          yPercent: -6,
          ease: "none",
          scrollTrigger: {
            trigger: rootRef.current,
            start: "top top",
            end: "bottom top",
            scrub: 0.6,
          },
        });
      });
      return () => mm.revert();
    },
    { scope: rootRef }
  );

  return (
    <section
      ref={rootRef}
      id="home"
      className="relative bg-cream-bg min-h-[calc(100dvh-2rem)] flex items-center pt-24 pb-12 lg:pt-28 lg:pb-16 overflow-hidden border-b border-warm-beige"
    >
      <div className="relative max-w-[1320px] w-full mx-auto px-6 md:px-10">
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          <div className="lg:col-span-6 min-w-0">
            <p className="hero-kicker font-mono text-[11px] tracking-[0.14em] text-wood-primary uppercase mb-5">
              Workshop Jepara &amp; Showroom Sukoharjo
            </p>

            <h1 className="font-serif font-normal leading-[0.94] tracking-[-0.03em] text-charcoal-dark text-[clamp(2.75rem,6.5vw,5rem)]">
              <span className="block overflow-hidden">
                <span className="hero-h1-line block">Keindahan Abadi</span>
              </span>
              <span className="block overflow-hidden">
                <span className="hero-h1-line block italic text-wood-primary">Keahlian Kayu Jati</span>
              </span>
            </h1>

            <p className="hero-desc mt-6 text-[15px] md:text-[16px] leading-[1.65] text-charcoal-dark/70 max-w-[48ch]">
              Furnitur kayu solid yang dirancang untuk bertahan lintas generasi. Dikerjakan langsung oleh pengrajin Jepara dengan seleksi jati dan mahoni perhutani pilihan.
            </p>

            <div className="hero-ctas mt-8 flex flex-wrap items-center gap-3.5">
              <a
                href="#products"
                className="inline-flex items-center px-6 py-3.5 bg-wood-primary hover:bg-wood-dark text-alabaster rounded-md text-sm font-semibold transition-colors"
              >
                Jelajahi Katalog
              </a>
              <a
                href="#contact"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-md border border-warm-beige bg-alabaster hover:border-charcoal-dark/35 text-charcoal-dark text-sm font-semibold transition-colors"
              >
                Konsultasi Desain Kustom
              </a>
            </div>

            <div className="hero-meta mt-12 grid grid-cols-3 border-t border-warm-beige pt-6">
              {[
                { k: "Material", v: "100% Kayu Solid" },
                { k: "Konstruksi", v: "Sambungan Purus" },
                { k: "Pesanan", v: "Ukuran & Warna Kustom" },
              ].map((s, idx) => (
                <div
                  key={s.k}
                  className={`${idx > 0 ? "border-l border-warm-beige pl-4 sm:pl-6" : "pr-4"}`}
                >
                  <div className="font-mono text-[10px] tracking-[0.12em] uppercase text-charcoal-dark/50">
                    {s.k}
                  </div>
                  <div className="text-[13px] font-semibold text-charcoal-dark mt-1.5 leading-snug">
                    {s.v}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="hero-card relative rounded-xl overflow-hidden bg-charcoal-dark border border-warm-beige shadow-[0_24px_56px_rgba(30,25,21,0.14)] aspect-[4/4.2] sm:aspect-[4/3.5] lg:aspect-[5/5.2]">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/saerah.jpeg"
                alt="Showroom Saerah Meubel Sukoharjo menampilkan koleksi furnitur kayu jati"
                className="hero-img absolute inset-0 w-full h-[116%] -top-[8%] object-cover will-change-transform"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-charcoal-dark/70 via-charcoal-dark/10 to-transparent" />
              <div className="absolute bottom-0 inset-x-0 p-4 sm:p-6 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
                <div className="rounded-lg bg-alabaster/95 backdrop-blur-sm border border-warm-beige px-4 py-3">
                  <div className="font-mono text-[10px] tracking-[0.14em] uppercase text-wood-primary font-medium">
                    Showroom Resmi
                  </div>
                  <div className="text-sm font-semibold text-charcoal-dark mt-0.5">
                    Jl. Dr. Muwardi No. 19–29, Sukoharjo
                  </div>
                  <div className="font-mono text-[11px] text-charcoal-dark/60 mt-0.5">
                    Buka setiap hari 08.00–17.00 WIB
                  </div>
                </div>
                <a
                  href="https://maps.app.goo.gl/cWsz2enfPzF3mMxEA"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-md bg-alabaster hover:bg-parchment text-charcoal-dark text-xs font-semibold border border-warm-beige transition-colors shrink-0"
                >
                  <MapPin className="w-3.5 h-3.5 text-wood-primary" />
                  Buka Peta Lokasi
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
