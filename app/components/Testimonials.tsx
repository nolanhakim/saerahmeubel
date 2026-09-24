"use client";
import { useRef } from "react";
import { Star, Quote } from "lucide-react";
import { gsap, useGSAP } from "../lib/gsap";

const testimonials = [
  { name: "Ibu R. K.", loc: "Jakarta", review: "Serat jati alaminya indah, sambungan rapi, solid tebal. Jadi pusat perhatian di rumah!" },
  { name: "Bpk. H. W.", loc: "Surabaya", review: "Komunikasi kooperatif — sketsa, kain linen, foto progress berkala. Packing palet kayu aman." },
  { name: "Ibu M. K.", loc: "Semarang", review: "Kamar set minimalis cantik kokoh, finishing satin halus. Harga kompetitif, kualitas jauh di atas retail mall." },
];

export default function Testimonials() {
  const ref = useRef<HTMLElement>(null);
  useGSAP(() => {
    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      gsap.from(".testi-head > *", { y: 14, autoAlpha: 0, duration: 0.55, stagger: 0.06, scrollTrigger: { trigger: ref.current, start: "top 82%" } });
      gsap.from(".testi-card", { y: 18, autoAlpha: 0, duration: 0.5, stagger: 0.08, ease: "power2.out", scrollTrigger: { trigger: ".testi-grid", start: "top 84%" } });
    });
    return () => mm.revert();
  }, { scope: ref });

  return (
    <section ref={ref} id="testimonials" className="py-20 lg:py-28 bg-white">
      <div className="max-w-[1280px] mx-auto px-6 md:px-10">
        <div className="testi-head flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div>
            <span className="inline-flex text-[11px] font-bold uppercase tracking-[0.18em] text-wood-primary bg-parchment border border-warm-beige rounded-full px-3 py-1">Ulasan Pelanggan</span>
            <h2 className="mt-4 font-serif text-[clamp(1.9rem,4vw,3rem)] font-light tracking-[-0.03em] leading-[1.05] text-charcoal-dark">Ulasan jujur dari<br />rumah pelanggan kami.</h2>
          </div>
          <p className="max-w-[36ch] text-sm leading-relaxed text-charcoal-dark/60 font-light">Kepuasan pelanggan adalah tolok ukur pertukangan kami.</p>
        </div>

        <div className="testi-grid grid md:grid-cols-3 gap-5 lg:gap-6">
          {testimonials.map((t) => (
            <div key={t.name} className="testi-card relative rounded-[20px] bg-cream-bg border border-warm-beige p-6 flex flex-col">
              <Quote className="w-7 h-7 text-wood-primary/20" />
              <div className="mt-4 flex gap-0.5 text-amber-gold">{Array.from({ length: 5 }).map((_, i) => (<Star key={i} className="w-3.5 h-3.5 fill-current" />))}</div>
              <p className="mt-4 text-[14px] leading-relaxed text-charcoal-dark/75 flex-1">“{t.review}”</p>
              <div className="mt-6 pt-4 border-t border-warm-beige flex items-center gap-3">
                <div className="w-9 h-9 rounded-full bg-charcoal-dark text-white grid place-items-center text-xs font-bold">{t.name.slice(0, 2).toUpperCase()}</div>
                <div><div className="text-sm font-semibold text-charcoal-dark">{t.name}</div><div className="text-[11px] tracking-wide text-charcoal-dark/45">{t.loc}</div></div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
