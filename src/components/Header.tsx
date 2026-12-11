"use client";

import { AnimatePresence, motion, useMotionValueEvent, useScroll } from "motion/react";
import { Menu, Phone, X } from "lucide-react";
import { useEffect, useState } from "react";
import Logo from "./Logo";
import { navLinks, site, waLink } from "@/lib/site";

export default function Header() {
  const { scrollY } = useScroll();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("#accueil");
  useMotionValueEvent(scrollY, "change", (v) => setScrolled(v > 40));

  // Scroll-spy : détecte la section visible au milieu de l'écran
  useEffect(() => {
    const sections = navLinks
      .map((l) => document.querySelector<HTMLElement>(l.href))
      .filter((el): el is HTMLElement => el !== null);
    const observer = new IntersectionObserver(
      (entries) => {
        for (const e of entries) if (e.isIntersecting) setActive(`#${e.target.id}`);
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    sections.forEach((s) => observer.observe(s));
    return () => observer.disconnect();
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
        scrolled ? "bg-white/90 py-2 shadow-lg shadow-navy-900/5 backdrop-blur-md" : "bg-transparent py-4"
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-5">
        <a href="#accueil" aria-label="HELIHOU SARL - Accueil">
          <Logo light={!scrolled} />
        </a>

        <nav className="hidden items-center gap-1 lg:flex">
          {navLinks.map((l) => {
            const isActive = active === l.href;
            return (
              <a
                key={l.href}
                href={l.href}
                onClick={() => setActive(l.href)}
                aria-current={isActive ? "page" : undefined}
                className={`relative isolate rounded-full px-4 py-2 text-sm font-semibold transition-colors ${
                  isActive
                    ? scrolled
                      ? "text-white"
                      : "text-navy-900"
                    : scrolled
                      ? "text-navy-800 hover:bg-navy-50"
                      : "text-white/90 hover:bg-white/10"
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="nav-active"
                    transition={{ type: "spring", stiffness: 380, damping: 32 }}
                    className={`absolute inset-0 -z-10 rounded-full ${scrolled ? "bg-navy-700" : "bg-brand-yellow"}`}
                  />
                )}
                {l.label}
              </a>
            );
          })}
        </nav>

        <div className="flex items-center gap-2">
          <a
            href={`tel:+${site.whatsapp}`}
            className={`hidden items-center gap-2 text-sm font-semibold md:flex ${
              scrolled ? "text-navy-700" : "text-white"
            }`}
          >
            <Phone className="h-4 w-4" /> {site.phoneDisplay}
          </a>
          <a
            href={waLink("Bonjour HELIHOU SARL, je souhaite obtenir un devis.")}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden rounded-full bg-brand-orange px-5 py-2.5 text-sm font-bold text-white shadow-lg shadow-brand-orange/30 transition hover:-translate-y-0.5 hover:bg-brand-orange-dark sm:inline-flex"
          >
            Devis gratuit
          </a>
          <button
            onClick={() => setOpen((o) => !o)}
            className={`rounded-full p-2 lg:hidden ${scrolled ? "text-navy-800" : "text-white"}`}
            aria-label="Menu"
            aria-expanded={open}
          >
            {open ? <X /> : <Menu />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.nav
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="overflow-hidden bg-white shadow-xl lg:hidden"
          >
            <div className="flex flex-col px-5 py-4">
              {navLinks.map((l) => (
                <a
                  key={l.href}
                  href={l.href}
                  onClick={() => {
                    setActive(l.href);
                    setOpen(false);
                  }}
                  aria-current={active === l.href ? "page" : undefined}
                  className={`flex items-center gap-3 border-b border-navy-50 py-3 font-semibold transition-colors ${
                    active === l.href ? "text-brand-orange" : "text-navy-800"
                  }`}
                >
                  <span
                    className={`h-2 w-2 rounded-full transition ${
                      active === l.href ? "bg-brand-orange" : "bg-transparent"
                    }`}
                  />
                  {l.label}
                </a>
              ))}
              <a
                href={waLink("Bonjour HELIHOU SARL, je souhaite obtenir un devis.")}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 rounded-full bg-brand-orange py-3 text-center font-bold text-white"
              >
                Devis gratuit sur WhatsApp
              </a>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
