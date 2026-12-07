"use client";
import { useRef } from "react";
import { Star } from "lucide-react";
import { gsap, useGSAP } from "../lib/gsap";

const testimonials = [
  {
    name: "Ibu Ratna K.",
    loc: "Jakarta",
    initials: "RK",
    review:
      "Serat jati alaminya indah, sambungan rapi, dan kayunya terasa solid tebal. Kursi tamu pesanan kami langsung menjadi pusat perhatian di ruang keluarga.",
  },
  {
    name: "Bapak Hendra W.",
    loc: "Surabaya",
    initials: "HW",
    review:
      "Komunikasi sangat kooperatif dari sketsa ukuran, pemilihan kain linen, sampai foto progress berkala. Packing palet kayunya aman hingga sampai rumah.",
  },
  {
    name: "Ibu Maya K.",
    loc: "Semarang",
    initials: "MK",
    review:
      "Kamar set minimalisnya cantik dan kokoh, finishing satinnya halus. Harganya sangat kompetitif dengan kualitas kayu yang jauh di atas retail mall.",
  },
];

export default function Testimonials() {
  const ref = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.from(".testi-head > *", {
          y: 14,
          autoAlpha: 0,
          duration: 0.55,
          stagger: 0.06,
          scrollTrigger: { trigger: ref.current, start: "top 82%" },
        });
        gsap.from(".testi-card", {
          y: 18,
          autoAlpha: 0,
          duration: 0.55,
          stagger: 0.08,
          ease: "power2.out",
          scrollTrigger: { trigger: ".testi-grid", start: "top 84%" },
        });
      });
      return () => mm.revert();
    },
    { scope: ref }
  );

  const [featured, ...others] = testimonials;

  return (
    <section
      ref={ref}
      id="testimonials"
      className="py-20 lg:py-28 bg-alabaster border-b border-warm-beige"
    >
      <div className="max-w-[1320px] mx-auto px-6 md:px-10">
        <div className="testi-head flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-10 border-b border-warm-beige">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-wood-primary">
              Ulasan Pelanggan
            </p>
            <h2 className="mt-3 font-serif text-[clamp(2rem,4vw,3.15rem)] font-normal tracking-[-0.02em] leading-[1.06] text-charcoal-dark">
              Cerita dari rumah pelanggan kami
            </h2>
          </div>
          <p className="max-w-[36ch] text-sm leading-relaxed text-charcoal-dark/65">
            Kepuasan pelanggan adalah tolok ukur utama kualitas pertukangan dan pelayanan kami.
          </p>
        </div>

        <div className="testi-grid mt-10 grid lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
          <article className="testi-card lg:col-span-6 rounded-xl bg-cream-bg border border-warm-beige p-7 sm:p-9 flex flex-col justify-between">
            <div>
              <div className="flex gap-1 text-amber-gold" aria-label="Rating 5 dari 5">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-current" />
                ))}
              </div>
              <blockquote className="mt-6 font-serif italic text-2xl sm:text-[1.7rem] leading-[1.38] text-charcoal-dark">
                “{featured.review}”
              </blockquote>
            </div>

            <div className="mt-8 pt-5 border-t border-warm-beige flex items-center gap-3.5">
              <div className="w-10 h-10 rounded-md bg-charcoal-dark text-alabaster grid place-items-center font-mono text-xs font-medium">
                {featured.initials}
              </div>
              <div>
                <div className="text-sm font-semibold text-charcoal-dark">
                  {featured.name}
                </div>
                <div className="font-mono text-[11px] text-charcoal-dark/55">
                  {featured.loc}
                </div>
              </div>
            </div>
          </article>

          <div className="lg:col-span-6 flex flex-col justify-between gap-6">
            {others.map((t) => (
              <article
                key={t.name}
                className="testi-card flex-1 rounded-xl bg-cream-bg border border-warm-beige p-6 sm:p-7 flex flex-col justify-between"
              >
                <div>
                  <div className="flex gap-1 text-amber-gold" aria-label="Rating 5 dari 5">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star key={i} className="w-3.5 h-3.5 fill-current" />
                    ))}
                  </div>
                  <blockquote className="mt-4 text-[15px] leading-[1.65] text-charcoal-dark/80">
                    “{t.review}”
                  </blockquote>
                </div>

                <div className="mt-6 pt-4 border-t border-warm-beige flex items-center gap-3">
                  <div className="w-9 h-9 rounded-md bg-parchment border border-warm-beige text-charcoal-dark grid place-items-center font-mono text-xs font-medium">
                    {t.initials}
                  </div>
                  <div>
                    <div className="text-sm font-semibold text-charcoal-dark">
                      {t.name}
                    </div>
                    <div className="font-mono text-[11px] text-charcoal-dark/55">
                      {t.loc}
                    </div>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
