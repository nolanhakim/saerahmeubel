"use client";
import { useState, useRef, useEffect } from "react";
import { Menu, X, ArrowUpRight } from "lucide-react";
import { gsap, useGSAP, ScrollTrigger } from "../lib/gsap";

const links = [
  { name: "Beranda", href: "#home" },
  { name: "Tentang", href: "#about" },
  { name: "Koleksi", href: "#collections" },
  { name: "Produk", href: "#products" },
  { name: "Keunggulan", href: "#why-choose-us" },
  { name: "Kontak", href: "#contact" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const headerRef = useRef<HTMLElement>(null);
  const drawerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = headerRef.current;
    if (!el) return;
    const st = ScrollTrigger.create({
      start: 20,
      end: 99999,
      onUpdate: (s) => {
        if (s.scroll() > 20) {
          el.classList.add("bg-cream-bg/92", "backdrop-blur-xl", "shadow-[0_1px_24px_rgba(23,20,18,0.08)]", "border-b", "border-warm-beige");
          el.classList.remove("bg-transparent", "py-6");
          el.classList.add("py-3");
        } else {
          el.classList.remove("bg-cream-bg/92", "backdrop-blur-xl", "shadow-[0_1px_24px_rgba(23,20,18,0.08)]", "border-b", "border-warm-beige", "py-3");
          el.classList.add("bg-transparent", "py-6");
        }
      },
    });
    return () => st.kill();
  }, []);

  useGSAP(() => {
    if (!drawerRef.current) return;
    if (open) {
      gsap.fromTo(drawerRef.current, { xPercent: 100 }, { xPercent: 0, duration: 0.55, ease: "power3.out", overwrite: true });
      gsap.fromTo(".nav-drawer-link", { y: 16, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: 0.4, stagger: 0.04, delay: 0.12, ease: "power2.out" });
    }
  }, { dependencies: [open] });

  useEffect(() => {
    if (open) document.body.style.overflow = "hidden";
    else document.body.style.overflow = "";
    return () => { document.body.style.overflow = ""; };
  }, [open]);

  return (
    <>
      <header ref={headerRef} className="fixed inset-x-0 top-0 z-30 bg-transparent py-6 transition-[background,box-shadow,padding] duration-300">
        <div className="max-w-[1280px] mx-auto px-6 md:px-10 flex items-center justify-between gap-6">
          <a href="#home" className="flex flex-col shrink-0">
            <span className="font-serif text-[1.7rem] font-bold tracking-[0.08em] text-wood-primary leading-none">SAERAH</span>
            <span className="text-[9px] tracking-[0.32em] text-charcoal-dark/55 font-semibold -mt-0.5">MEBEL PILIHAN · SUKOHARJO</span>
          </a>
          <nav className="hidden lg:flex items-center gap-1 bg-white/80 backdrop-blur rounded-full p-1 border border-warm-beige shadow-sm">
            {links.map((l) => (
              <a key={l.name} href={l.href} className="px-4 py-1.5 text-[13px] font-medium tracking-wide text-charcoal-dark/75 hover:text-wood-primary rounded-full hover:bg-parchment transition-colors">
                {l.name}
              </a>
            ))}
          </nav>
          <div className="hidden lg:flex items-center gap-3">
            <a href="https://wa.me/6285879173751?text=Halo%20Saerah%20Meubel" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 pl-5 pr-1.5 py-1.5 bg-wood-primary hover:bg-wood-dark text-white text-[13px] font-semibold rounded-full transition-colors">
              WhatsApp <span className="w-7 h-7 grid place-items-center bg-white text-wood-primary rounded-full"><ArrowUpRight className="w-3.5 h-3.5" /></span>
            </a>
          </div>
          <button onClick={() => setOpen(true)} className="lg:hidden w-10 h-10 grid place-items-center rounded-full bg-white border border-warm-beige shadow-sm text-charcoal-dark" aria-label="Buka menu">
            <Menu className="w-5 h-5" />
          </button>
        </div>
      </header>

      {open && <div onClick={() => setOpen(false)} className="fixed inset-0 z-40 bg-charcoal-dark/40 backdrop-blur-[2px] lg:hidden" />}

      <div ref={drawerRef} style={{ transform: open ? undefined : "translateX(100%)" }} className="fixed inset-y-0 right-0 z-50 w-[84%] max-w-[360px] bg-cream-bg flex flex-col lg:hidden will-change-transform" aria-hidden={!open}>
        <div className="flex items-center justify-between px-7 pt-7 pb-6 border-b border-warm-beige">
          <span className="font-serif text-xl font-bold tracking-widest text-wood-primary">SAERAH</span>
          <button onClick={() => setOpen(false)} className="w-9 h-9 grid place-items-center rounded-full border border-warm-beige bg-white" aria-label="Tutup menu"><X className="w-4 h-4" /></button>
        </div>
        <nav className="flex flex-col px-7 pt-8 gap-1">
          {links.map((l) => (
            <a key={l.name} href={l.href} onClick={() => setOpen(false)} className="nav-drawer-link py-3 text-[15px] font-medium border-b border-warm-beige/60 last:border-0 flex items-center justify-between">
              {l.name} <ArrowUpRight className="w-4 h-4 opacity-40" />
            </a>
          ))}
        </nav>
        <div className="mt-auto p-7">
          <a href="https://wa.me/6285879173751" target="_blank" rel="noopener noreferrer" onClick={() => setOpen(false)} className="flex items-center justify-center gap-2 w-full py-4 bg-wood-primary text-white text-sm font-bold rounded-full">Hubungi WhatsApp <ArrowUpRight className="w-4 h-4" /></a>
        </div>
      </div>
    </>
  );
}
