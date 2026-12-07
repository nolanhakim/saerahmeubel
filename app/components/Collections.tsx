"use client";
import Image from "next/image";
import { useRef } from "react";
import { gsap, useGSAP } from "../lib/gsap";

const collections = [
  {
    title: "Ruang Tamu & Keluarga",
    desc: "Kursi tamu ukir jati klasik dan bangku teras panjang untuk kehangatan berkumpul.",
    image: "/kursi.jpeg",
    category: "Kursi & Sofa",
    span: "lg:col-span-7",
    aspect: "aspect-[16/10]",
  },
  {
    title: "Lemari & Kabinet Pajangan",
    desc: "Lemari ukir bambu dan kabinet minimalis dua pintu dengan sekat lapang.",
    image: "/lemari.jpeg",
    category: "Lemari & Kabinet",
    span: "lg:col-span-5",
    aspect: "aspect-[4/3] lg:aspect-[11/10]",
  },
  {
    title: "Meja Konsol & Kerja",
    desc: "Konsol serbaguna dan meja kerja minimalis dari kayu jati solid.",
    image: "/meja.jpeg",
    category: "Meja & Konsol",
    span: "lg:col-span-5",
    aspect: "aspect-[4/3] lg:aspect-[11/10]",
  },
  {
    title: "Kustom & Kursi Stool",
    desc: "Set meja belajar sekolah, rak sudut melengkung, dan dingklik kustom sesuai kebutuhan.",
    image: "/kustom.jpeg",
    category: "Kustom & Stool",
    span: "lg:col-span-7",
    aspect: "aspect-[16/10]",
  },
];

export default function Collections() {
  const ref = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.from(".coll-head > *", {
          y: 16,
          autoAlpha: 0,
          duration: 0.55,
          stagger: 0.08,
          ease: "power2.out",
          scrollTrigger: { trigger: ref.current, start: "top 80%" },
        });
        gsap.from(".coll-card", {
          y: 20,
          autoAlpha: 0,
          duration: 0.6,
          stagger: 0.08,
          ease: "power2.out",
          scrollTrigger: { trigger: ".coll-grid", start: "top 82%" },
        });
      });
      return () => mm.revert();
    },
    { scope: ref }
  );

  const handleSelectCollection = (category: string) => {
    window.dispatchEvent(new CustomEvent("saerah:select-category", { detail: category }));
  };

  return (
    <section
      ref={ref}
      id="collections"
      className="py-20 lg:py-28 bg-alabaster border-y border-hairline"
    >
      <div className="max-w-[1320px] mx-auto px-6 md:px-10">
        <div className="coll-head flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
          <div>
            <span className="text-xs font-semibold tracking-wide text-teak">Inspirasi Ruang</span>
            <h2 className="mt-3 font-serif text-[clamp(2rem,3.8vw,3.15rem)] font-normal tracking-[-0.025em] leading-[1.08] text-espresso max-w-[18ch]">
              Koleksi pilihan untuk setiap sudut hunian.
            </h2>
          </div>
          <p className="max-w-[38ch] text-sm leading-relaxed text-umber">
            Pilih kategori ruang untuk menyaring katalog di bawah sesuai kebutuhan furnitur Anda.
          </p>
        </div>

        <div className="coll-grid grid lg:grid-cols-12 gap-7 lg:gap-8">
          {collections.map((item) => (
            <a
              key={item.title}
              href="#products"
              onClick={() => handleSelectCollection(item.category)}
              className={`coll-card group flex flex-col ${item.span}`}
            >
              <div
                className={`relative ${item.aspect} w-full overflow-hidden rounded-xl bg-sand border border-hairline`}
              >
                <Image
                  src={item.image}
                  alt={item.title}
                  fill
                  sizes="(max-width: 1024px) 100vw, 55vw"
                  className="object-cover group-hover:scale-[1.03] transition-transform duration-700 ease-out"
                />
              </div>
              <div className="mt-4 flex items-start justify-between gap-4">
                <div>
                  <h3 className="font-serif text-[21px] font-medium tracking-tight text-espresso group-hover:text-teak transition-colors">
                    {item.title}
                  </h3>
                  <p className="mt-1 text-sm leading-relaxed text-umber max-w-[46ch]">
                    {item.desc}
                  </p>
                </div>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
