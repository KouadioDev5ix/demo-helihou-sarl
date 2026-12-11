"use client";

import { motion } from "motion/react";
import { MessageCircle } from "lucide-react";
import Logo from "./Logo";
import { CurrentYear, Reveal } from "./motion";
import { navLinks, services, site, waLink } from "@/lib/site";

export function MapBlock() {
  return (
    <section className="bg-white py-20">
      <div className="mx-auto max-w-7xl px-5">
        <Reveal>
          <div className="grid overflow-hidden rounded-[2rem] shadow-2xl shadow-navy-900/10 ring-1 ring-slate-200 lg:grid-cols-[1fr_2fr]">
            <div className="flex flex-col justify-center bg-brand-yellow p-10">
              <p className="text-sm font-bold uppercase tracking-[0.2em] text-navy-700">Nous trouver</p>
              <h3 className="mt-3 font-display text-3xl font-black leading-tight text-navy-900">
                Situé à {site.city}, entre la Basilique et l&apos;hôtel Onyx
              </h3>
              <p className="mt-4 text-navy-900/80">
                Visitez notre unité de production pour voir nos poteaux et briques, ou appelez-nous pour une visite de votre chantier.
              </p>
              <a
                href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent("Basilique Notre-Dame de la Paix Yamoussoukro")}`}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-6 inline-flex w-fit rounded-full bg-navy-900 px-6 py-3 font-bold text-white transition hover:bg-navy-700"
              >
                Itinéraire Google Maps
              </a>
            </div>
            <iframe
              title="Localisation HELIHOU SARL à Yamoussoukro"
              src={site.mapEmbed}
              className="h-80 w-full border-0 lg:h-full lg:min-h-[26rem]"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </Reveal>
      </div>
    </section>
  );
}

export default function Footer() {
  return (
    <footer className="relative bg-asphalt text-white">
      <div className="hazard h-3 w-full opacity-90" />
      <div className="mx-auto grid max-w-7xl gap-12 px-5 py-16 md:grid-cols-2 lg:grid-cols-4">
        <div className="lg:col-span-1">
          <Logo light />
          <p className="mt-5 text-sm leading-relaxed text-white/60">
            {site.slogan}. Construction routière, poteaux en béton et briques de qualité à {site.city}.
          </p>
        </div>
        <div>
          <p className="font-display text-lg font-extrabold">Navigation</p>
          <ul className="mt-4 space-y-2.5 text-sm text-white/60">
            {navLinks.map((l) => (
              <li key={l.href}>
                <a href={l.href} className="transition hover:text-brand-yellow">
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <p className="font-display text-lg font-extrabold">Services</p>
          <ul className="mt-4 space-y-2.5 text-sm text-white/60">
            {services.map((s) => (
              <li key={s.title}>
                <a href="#services" className="transition hover:text-brand-yellow">
                  {s.title}
                </a>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <p className="font-display text-lg font-extrabold">Contact</p>
          <ul className="mt-4 space-y-2.5 text-sm text-white/60">
            <li>{site.address}</li>
            <li>
              <a href={`tel:+${site.whatsapp}`} className="hover:text-brand-yellow">
                {site.phoneDisplay}
              </a>
            </li>
            <li>{site.email}</li>
            <li>{site.hours}</li>
          </ul>
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-3 px-5 py-6 text-xs text-white/40 sm:flex-row">
          <p>© <CurrentYear /> HELIHOU SARL. Tous droits réservés.</p>
          <p>RCCM CI-ABJ-2020-B-15691</p>
        </div>
      </div>
    </footer>
  );
}

export function WhatsAppFab() {
  return (
    <motion.a
      href={waLink("Bonjour HELIHOU SARL, je souhaite obtenir un devis.")}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Discuter sur WhatsApp"
      initial={{ scale: 0, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ delay: 1.5, type: "spring", stiffness: 260, damping: 18 }}
      whileHover={{ scale: 1.1 }}
      className="fixed bottom-5 right-5 z-50 grid h-16 w-16 place-items-center rounded-full bg-[#25D366] text-white shadow-2xl shadow-[#25D366]/40"
    >
      <span className="absolute inset-0 animate-ping rounded-full bg-[#25D366] opacity-30" />
      <MessageCircle className="relative h-8 w-8" />
    </motion.a>
  );
}
