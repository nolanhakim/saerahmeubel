"use client";

import { useState, useEffect } from "react";
import { Menu, X, PhoneCall } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const navLinks = [
  { name: "Beranda", href: "#home" },
  { name: "Tentang Kami", href: "#about" },
  { name: "Koleksi", href: "#collections" },
  { name: "Produk", href: "#products" },
  { name: "Keunggulan", href: "#why-choose-us" },
  { name: "Kontak", href: "#contact" },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-30 transition-all duration-300 ${scrolled
          ? "bg-cream-bg/85 backdrop-blur-md shadow-sm border-b border-warm-beige/20 py-3"
          : "bg-transparent py-5"
          }`}
      >
        <div className="max-w-7xl mx-auto px-6 md:px-12 flex items-center justify-between">
          {/* Logo */}
          <a
            href="#home"
            className={`flex flex-col transition-opacity duration-300 ${
              isOpen ? "opacity-0 pointer-events-none" : "opacity-100"
            }`}
          >
            <span className="font-serif text-2xl font-bold tracking-wider text-wood-primary">
              SAERAH
            </span>
            <span className="text-[10px] uppercase tracking-[0.25em] text-charcoal-dark/60 -mt-1 font-semibold">
              Mebel Pilihan
            </span>
          </a>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="text-sm font-medium tracking-wide text-charcoal-dark/80 hover:text-wood-primary transition-colors duration-200"
              >
                {link.name}
              </a>
            ))}
          </nav>

          {/* CTA Button */}
          <div className="hidden md:flex items-center">
            <a
              href="https://wa.me/6285879173751?text=Halo%20Saerah%20Meubel%2C%20saya%20tertarik%20dengan%20katalog%20furnitur%20Anda."
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 px-5 py-2.5 bg-wood-primary hover:bg-wood-dark text-white text-sm font-semibold rounded-full shadow-md transition-all duration-300 hover:-translate-y-0.5"
            >
              <PhoneCall className="w-4 h-4" />
              <span>WhatsApp</span>
            </a>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsOpen(true)}
            className="md:hidden p-2 text-charcoal-dark focus:outline-none"
            aria-label="Open Menu"
            suppressHydrationWarning
          >
            <Menu className="w-6 h-6" />
          </button>
        </div>
      </header>

      {/* Mobile Sidebar */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, x: "100%" }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: "100%" }}
            transition={{ type: "spring", damping: 25, stiffness: 200 }}
            className="fixed inset-y-0 right-0 z-50 w-4/5 max-w-sm bg-cream-bg shadow-2xl p-8 flex flex-col md:hidden border-l border-warm-beige/35"
          >
            <div className="flex justify-between items-center mb-10 mt-4">
              <div className="flex flex-col">
                <span className="font-serif text-xl font-bold tracking-wider text-wood-primary">
                  SAERAH
                </span>
                <span className="text-[9px] uppercase tracking-widest text-charcoal-dark/50">
                  Mebel Pilihan
                </span>
              </div>
              <button
                onClick={() => setIsOpen(false)}
                className="p-2 text-charcoal-dark focus:outline-none"
                aria-label="Close Menu"
              >
                <X className="w-6 h-6" />
              </button>
            </div>

            <nav className="flex flex-col gap-6 mb-10">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={() => setIsOpen(false)}
                  className="text-lg font-medium text-charcoal-dark hover:text-wood-primary transition-colors"
                >
                  {link.name}
                </a>
              ))}
            </nav>

            <a
              href="https://wa.me/6285879173751?text=Halo%20Saerah%20Meubel%2C%20saya%20tertarik%20dengan%20katalog%20furnitur%20Anda."
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setIsOpen(false)}
              className="flex items-center justify-center gap-2 w-full py-3.5 bg-wood-primary text-white font-semibold rounded-full shadow-md hover:bg-wood-dark transition-colors"
            >
              <PhoneCall className="w-4 h-4" />
              <span>Hubungi WhatsApp</span>
            </a>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Mobile Drawer Overlay */}
      {isOpen && (
        <div
          onClick={() => setIsOpen(false)}
          className="fixed inset-0 z-40 bg-black/30 backdrop-blur-sm md:hidden"
        />
      )}
    </>
  );
}
