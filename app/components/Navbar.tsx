"use client";
import { useState, useRef, useEffect } from "react";
import { Menu, X } from "lucide-react";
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
  const [activeId, setActiveId] = useState("#home");
  const headerRef = useRef<HTMLElement>(null);
  const drawerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = headerRef.current;
    if (!el) return;
    const st = ScrollTrigger.create({
      start: 24,
      end: 99999,
      onUpdate: (s) => {
        if (s.scroll() > 24) {
          el.classList.add(
            "bg-cream-bg/92",
            "backdrop-blur-md",
            "border-b",
            "border-warm-beige",
            "py-3.5"
          );
          el.classList.remove("bg-transparent", "py-5");
        } else {
          el.classList.remove(
            "bg-cream-bg/92",
            "backdrop-blur-md",
            "border-b",
            "border-warm-beige",
            "py-3.5"
          );
          el.classList.add("bg-transparent", "py-5");
        }
      },
    });
    return () => st.kill();
  }, []);

  useEffect(() => {
    const updateActive = () => {
      const triggerY = Math.min(260, window.innerHeight * 0.35);
      let current = links[0].href;

      if (
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 40
      ) {
        current = links[links.length - 1].href;
      } else {
        for (const l of links) {
          const el = document.querySelector<HTMLElement>(l.href);
          if (el && el.getBoundingClientRect().top <= triggerY) {
            current = l.href;
          }
        }
      }

      setActiveId(current);
    };

    updateActive();
    window.addEventListener("scroll", updateActive, { passive: true });
    window.addEventListener("resize", updateActive, { passive: true });
    return () => {
      window.removeEventListener("scroll", updateActive);
      window.removeEventListener("resize", updateActive);
    };
  }, []);

  useGSAP(
    () => {
      if (!drawerRef.current || !open) return;
      gsap.fromTo(
        drawerRef.current,
        { xPercent: 100 },
        { xPercent: 0, duration: 0.45, ease: "power3.out", overwrite: true }
      );
      gsap.fromTo(
        ".nav-drawer-link",
        { y: 14, autoAlpha: 0 },
        { y: 0, autoAlpha: 1, duration: 0.35, stagger: 0.04, delay: 0.1, ease: "power2.out" }
      );
    },
    { dependencies: [open] }
  );

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    if (open) {
      document.body.style.overflow = "hidden";
      window.addEventListener("keydown", onKeyDown);
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  return (
    <>
      <header
        ref={headerRef}
        className="fixed inset-x-0 top-0 z-30 bg-transparent py-5 transition-[background,border-color,padding] duration-300"
      >
        <div className="max-w-[1320px] mx-auto px-6 md:px-10 flex items-center justify-between gap-6">
          <a href="#home" className="flex flex-col shrink-0 group">
            <span className="font-serif text-[1.55rem] font-semibold tracking-[0.06em] text-charcoal-dark leading-none group-hover:text-wood-primary transition-colors">
              SAERAH MEUBEL
            </span>
            <span className="font-mono text-[10px] tracking-[0.18em] text-charcoal-dark/50 mt-1">
              SUKOHARJO, JAWA TENGAH
            </span>
          </a>

          <nav aria-label="Navigasi utama" className="hidden lg:flex items-center gap-7">
            {links.map((l) => {
              const isActive = activeId === l.href;
              return (
                <a
                  key={l.name}
                  href={l.href}
                  onClick={() => setActiveId(l.href)}
                  aria-current={isActive ? "page" : undefined}
                  className={`relative py-1 text-[13px] font-medium tracking-wide transition-colors ${
                    isActive
                      ? "text-wood-primary font-semibold"
                      : "text-charcoal-dark/70 hover:text-charcoal-dark"
                  }`}
                >
                  {l.name}
                  <span
                    className={`absolute left-0 right-0 -bottom-0.5 h-[1.5px] bg-wood-primary transition-transform duration-300 origin-left ${
                      isActive ? "scale-x-100" : "scale-x-0"
                    }`}
                  />
                </a>
              );
            })}
          </nav>

          <div className="hidden lg:flex items-center">
            <a
              href="https://wa.me/6285879173751?text=Halo%20Saerah%20Meubel"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2.5 bg-wood-primary hover:bg-wood-dark text-alabaster text-[13px] font-medium rounded-md transition-colors"
            >
              Konsultasi WhatsApp
            </a>
          </div>

          <button
            onClick={() => setOpen(true)}
            className="lg:hidden w-10 h-10 grid place-items-center rounded-md border border-warm-beige bg-alabaster text-charcoal-dark hover:border-charcoal-dark/30 transition-colors"
            aria-label="Buka menu navigasi"
            aria-expanded={open}
          >
            <Menu className="w-5 h-5" />
          </button>
        </div>
      </header>

      {open && (
        <div
          onClick={() => setOpen(false)}
          className="fixed inset-0 z-40 bg-charcoal-dark/45 backdrop-blur-[2px] lg:hidden"
          aria-hidden="true"
        />
      )}

      <div
        ref={drawerRef}
        style={{ transform: open ? undefined : "translateX(100%)" }}
        className="fixed inset-y-0 right-0 z-50 w-[85%] max-w-[360px] bg-cream-bg border-l border-warm-beige flex flex-col lg:hidden will-change-transform"
        aria-hidden={!open}
      >
        <div className="flex items-center justify-between px-7 pt-6 pb-5 border-b border-warm-beige">
          <span className="font-serif text-lg font-semibold tracking-[0.06em] text-charcoal-dark">
            SAERAH MEUBEL
          </span>
          <button
            onClick={() => setOpen(false)}
            className="w-9 h-9 grid place-items-center rounded-md border border-warm-beige bg-alabaster text-charcoal-dark"
            aria-label="Tutup menu navigasi"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <nav aria-label="Navigasi seluler" className="flex flex-col px-7 pt-6">
          {links.map((l) => (
            <a
              key={l.name}
              href={l.href}
              onClick={() => {
                setActiveId(l.href);
                setOpen(false);
              }}
              className={`nav-drawer-link py-3.5 text-[15px] font-medium border-b border-warm-beige/80 last:border-0 flex items-center justify-between ${
                activeId === l.href ? "text-wood-primary font-semibold" : "text-charcoal-dark"
              }`}
            >
              {l.name}
            </a>
          ))}
        </nav>

        <div className="mt-auto p-7 border-t border-warm-beige bg-alabaster">
          <p className="font-mono text-[11px] text-charcoal-dark/55 mb-3">
            Buka setiap hari 08.00–17.00 WIB
          </p>
          <a
            href="https://wa.me/6285879173751?text=Halo%20Saerah%20Meubel"
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => setOpen(false)}
            className="flex items-center justify-center gap-2 w-full py-3.5 bg-wood-primary hover:bg-wood-dark text-alabaster text-sm font-semibold rounded-md transition-colors"
          >
            Hubungi WhatsApp
          </a>
        </div>
      </div>
    </>
  );
}
