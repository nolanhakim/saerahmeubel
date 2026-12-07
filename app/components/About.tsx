"use client";
import Image from "next/image";
import { useRef } from "react";
import { gsap, useGSAP } from "../lib/gsap";

const specs = [
  {
    label: "Seleksi Kayu",
    value: "100% Jati & Mahoni Solid",
    desc: "Kayu legal Perhutani tua melalui proses kiln-dry agar tidak menyusut atau melengkung.",
  },
  {
    label: "Konstruksi",
    value: "Sambungan Purus Tradisional",
    desc: "Teknik mortise-tenon presisi tanpa paku berlebih, dirancang tahan puluhan tahun.",
  },
  {
    label: "Pilihan Finishing",
    value: "8+ Karakter Permukaan",
    desc: "Tersedia natural oil, satin varnish, melamine, hingga high-gloss sesuai karakter ruang.",
  },
  {
    label: "Skala Pengerjaan",
    value: "Hunian & Proyek Instansi",
    desc: "Melayani satuan kustom rumah tangga maupun pengadaan meja kursi sekolah dan kafe.",
  },
];

export default function About() {
  const ref = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.from(".about-media", {
          y: 24,
          autoAlpha: 0,
          duration: 0.75,
          ease: "power3.out",
          scrollTrigger: { trigger: ref.current, start: "top 80%" },
        });
        gsap.from(".about-copy > *", {
          y: 16,
          autoAlpha: 0,
          duration: 0.55,
          stagger: 0.06,
          ease: "power2.out",
          scrollTrigger: { trigger: ref.current, start: "top 76%" },
        });
      });
      return () => mm.revert();
    },
    { scope: ref }
  );

  return (
    <section ref={ref} id="about" className="py-20 lg:py-28 bg-paper">
      <div className="max-w-[1320px] mx-auto px-6 md:px-10">
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-16 items-start">
          <div className="about-media lg:col-span-5">
            <div className="relative rounded-2xl overflow-hidden border border-hairline bg-sand aspect-[4/5]">
              <Image
                src="/saerah2.jpeg"
                alt="Toko dan workshop Saerah Meubel di Sukoharjo"
                fill
                sizes="(max-width: 1024px) 100vw, 40vw"
                className="object-cover"
              />
            </div>
            <p className="mt-3 text-xs text-umber">
              Warisan pertukangan keluarga · Jl. Dr. Muwardi, Sukoharjo
            </p>
          </div>

          <div className="about-copy lg:col-span-7 flex flex-col">
            <span className="text-xs font-semibold tracking-wide text-teak">
              Tentang Saerah Meubel
            </span>
            <h2 className="mt-3 font-serif text-[clamp(2rem,3.8vw,3.15rem)] font-normal tracking-[-0.025em] leading-[1.08] text-espresso">
              Karya kayu terbaik dari tangan pengrajin yang memahami serat.
            </h2>

            <div className="mt-6 space-y-4 text-[15px] leading-[1.75] text-umber max-w-[60ch]">
              <p>
                Berawal dari usaha keluarga yang menjaga tradisi pertukangan Jepara, Saerah Meubel
                menghadirkan kehangatan kayu jati dan mahoni pilihan ke dalam setiap potongan
                furnitur yang fungsional dan tahan lama.
              </p>
              <p>
                Kami tidak menggunakan papan partikel atau kayu campuran. Setiap komponen
                melewati seleksi serat, pengeringan optimal, dan pengamplasan halus sebelum
                masuk tahap finishing.
              </p>
            </div>

            <dl className="mt-10 grid sm:grid-cols-2 border-t border-hairline">
              {specs.map((item, idx) => (
                <div
                  key={item.label}
                  className={`py-6 border-b border-hairline ${
                    idx % 2 === 0 ? "sm:pr-8" : "sm:pl-8 sm:border-l"
                  }`}
                >
                  <dt className="text-xs font-medium text-umber">{item.label}</dt>
                  <dd className="mt-1 font-serif text-lg font-medium text-espresso">
                    {item.value}
                  </dd>
                  <dd className="mt-1.5 text-[13.5px] leading-relaxed text-umber">{item.desc}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </div>
    </section>
  );
}
