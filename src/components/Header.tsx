"use client";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, Menu, X } from "lucide-react";
import { useEffect, useState } from "react";
import { theme } from "@/lib/theme";

export default function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 18);
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  const links = [
    ["Home", "#home"],
    ["About", "#about"],
    ["Services", "#services"],
    ["Packages", "#packages"],
    ["Contact", "#contact"],
  ];
  return (
    <header
      className={`fixed left-0 right-0 top-0 z-50 border-b transition-all duration-300 ${scrolled ? "border-slate-200/80 bg-white/90 shadow-sm backdrop-blur-xl" : "border-white/20 bg-white/55 backdrop-blur-md"}`}
    >
      <div className="container flex h-[76px] items-center justify-between">
        <a
          href="#home"
          aria-label={theme.brand.name}
          className="flex items-center"
        >
          <img
            src={theme.brand.logo}
            alt={theme.brand.name}
            className="h-11 w-auto"
          />
        </a>
        <nav className="hidden items-center gap-8 md:flex">
          {links.map(([label, href]) => (
            <a
              key={label}
              href={href}
              className="group relative py-3 text-[13px] font-semibold text-slate-500 transition hover:text-blue-600"
            >
              <span>{label}</span>
              <span className="absolute bottom-0 left-0 h-0.5 w-0 rounded-full bg-teal-400 transition-all duration-300 group-hover:w-full" />
            </a>
          ))}
        </nav>
        <a
          href="#contact"
          className="hidden items-center gap-2 rounded-full bg-gradient-to-r from-blue-600 to-teal-400 px-5 py-3 text-[13px] font-bold text-white shadow-lg shadow-blue-600/20 transition hover:-translate-y-0.5 md:flex"
        >
          Book a test <ArrowRight size={15} />
        </a>
        <button
          aria-label={open ? "Close menu" : "Open menu"}
          className="rounded-lg p-2 text-slate-700 md:hidden"
          onClick={() => setOpen(!open)}
        >
          {open ? <X /> : <Menu />}
        </button>
      </div>
      <AnimatePresence>
        {open && (
          <motion.nav
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="overflow-hidden border-t border-slate-100 bg-white md:hidden"
          >
            {links.map(([label, href]) => (
              <a
                onClick={() => setOpen(false)}
                className="block px-5 py-3 text-sm font-semibold text-slate-600"
                href={href}
                key={label}
              >
                {label}
              </a>
            ))}
            <a
              onClick={() => setOpen(false)}
              href="#contact"
              className="mx-5 mb-4 block rounded-full bg-blue-600 px-5 py-3 text-center text-sm font-bold text-white"
            >
              Book a test
            </a>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
