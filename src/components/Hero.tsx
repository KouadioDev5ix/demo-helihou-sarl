"use client";

import Image from "next/image";
import { motion, useScroll, useTransform } from "motion/react";
import { ArrowRight, MapPin, MessageCircle } from "lucide-react";
import { useRef } from "react";
import { site, waLink } from "@/lib/site";

const ease = [0.22, 1, 0.36, 1] as const;

export default function Hero() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const bgY = useTransform(scrollYProgress, [0, 1], ["0%", "30%"]);
  const cardY = useTransform(scrollYProgress, [0, 1], [0, -120]);
  const cardY2 = useTransform(scrollYProgress, [0, 1], [0, -60]);
  const textOpacity = useTransform(scrollYProgress, [0, 0.7], [1, 0]);

  return (
    <section
      id="accueil"
      ref={ref}
      className="grain relative isolate flex min-h-[100svh] items-center overflow-hidden bg-navy-950 pt-28 pb-36"
    >
      <motion.div style={{ y: bgY }} className="absolute inset-0 -z-10">
        <Image
          src="/images/yamoussoukro.webp"
          alt="Basilique Notre-Dame de la Paix, Yamoussoukro"
          fill
          priority
          sizes="100vw"
          className="object-cover opacity-25"
        />
        <div className="absolute inset-0 bg-gradient-to-br from-navy-950 via-navy-900/90 to-navy-700/70" />
      </motion.div>

      {/* halos */}
      <div className="absolute -left-40 top-20 -z-10 h-[32rem] w-[32rem] rounded-full bg-navy-500/30 blur-[120px]" />
      <div className="absolute -right-20 bottom-10 -z-10 h-80 w-80 rounded-full bg-brand-orange/20 blur-[100px]" />

      <div className="mx-auto grid w-full max-w-7xl items-center gap-14 px-5 lg:grid-cols-[1.15fr_1fr]">
        <motion.div style={{ opacity: textOpacity }}>
          <motion.span
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease }}
            className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-1.5 text-sm font-semibold text-brand-yellow backdrop-blur"
          >
            <MapPin className="h-4 w-4" /> Basée à {site.city} · Côte d&apos;Ivoire
          </motion.span>

          <h1 className="mt-6 font-display font-black uppercase leading-[0.92] tracking-tight text-white">
            {["Des solutions", "solides"].map((line, i) => (
              <span key={line} className="block overflow-hidden pb-1">
                <motion.span
                  initial={{ y: "110%" }}
                  animate={{ y: 0 }}
                  transition={{ duration: 0.9, ease, delay: 0.15 + i * 0.12 }}
                  className={`block ${
                    i === 1
                      ? "bg-gradient-to-r from-white via-navy-100 to-navy-200 bg-clip-text text-6xl italic text-transparent sm:text-8xl lg:text-[8.5rem]"
                      : "text-4xl sm:text-6xl lg:text-7xl"
                  }`}
                >
                  {line}
                </motion.span>
              </span>
            ))}
          </h1>
          <motion.p
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, ease, delay: 0.55 }}
            className="mt-4 inline-block -skew-x-6 bg-brand-yellow px-4 py-1.5 font-display text-lg font-extrabold uppercase text-navy-900 sm:text-2xl"
          >
            <span className="inline-block skew-x-6">pour un avenir durable</span>
          </motion.p>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease, delay: 0.7 }}
            className="mt-7 max-w-xl text-lg leading-relaxed text-navy-100/80"
          >
            Construction routière, fabrication et implantation de poteaux en béton, production de briques
            et parpaings. HELIHOU SARL bâtit les infrastructures qui relient et font grandir nos villes.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease, delay: 0.85 }}
            className="mt-9 flex flex-wrap gap-4"
          >
            <a
              href={waLink("Bonjour HELIHOU SARL, je souhaite obtenir un devis pour mon projet.")}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-2.5 rounded-full bg-[#25D366] px-7 py-4 font-bold text-white shadow-xl shadow-[#25D366]/30 transition hover:-translate-y-1"
            >
              <MessageCircle className="h-5 w-5" /> Devis sur WhatsApp
            </a>
            <a
              href="#services"
              className="group inline-flex items-center gap-2 rounded-full border border-white/25 px-7 py-4 font-bold text-white transition hover:bg-white hover:text-navy-900"
            >
              Nos services
              <ArrowRight className="h-5 w-5 transition group-hover:translate-x-1" />
            </a>
          </motion.div>
        </motion.div>

        {/* Visuels */}
        <div className="relative hidden h-[520px] lg:block">
          <motion.div
            style={{ y: cardY }}
            initial={{ opacity: 0, x: 60, rotate: 4 }}
            animate={{ opacity: 1, x: 0, rotate: 3 }}
            transition={{ duration: 1.1, ease, delay: 0.3 }}
            className="absolute right-0 top-0 h-72 w-[88%] overflow-hidden rounded-3xl border-4 border-white/10 shadow-2xl"
          >
            <Image src="/images/poteaux.webp" alt="Poteaux en béton HELIHOU" fill sizes="40vw" className="object-cover" />
            <div className="absolute inset-0 bg-gradient-to-b from-navy-950/70 to-transparent" />
            <span className="absolute left-5 top-4 font-display text-lg font-extrabold text-white">
              Poteaux en béton de qualité
            </span>
          </motion.div>
          <motion.div
            style={{ y: cardY2 }}
            initial={{ opacity: 0, x: -40, rotate: -6 }}
            animate={{ opacity: 1, x: 0, rotate: -4 }}
            transition={{ duration: 1.1, ease, delay: 0.5 }}
            className="absolute bottom-6 left-0 h-60 w-[70%] overflow-hidden rounded-3xl border-4 border-white/10 shadow-2xl"
          >
            <Image src="/images/parpaings.webp" alt="Production de parpaings" fill sizes="35vw" className="object-cover" />
            <div className="absolute inset-0 bg-gradient-to-t from-navy-950/70 to-transparent" />
            <span className="absolute bottom-4 left-5 font-display text-lg font-extrabold text-white">
              Briques & parpaings
            </span>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, scale: 0.6 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, ease, delay: 1 }}
            className="absolute bottom-24 right-4 rounded-2xl bg-white p-5 shadow-2xl"
          >
            <p className="font-display text-4xl font-black text-navy-700">24h</p>
            <p className="text-sm font-semibold text-slate-500">pour recevoir votre devis</p>
          </motion.div>
        </div>
      </div>

      {/* Route animée */}
      <div className="absolute inset-x-0 bottom-0 h-24 bg-asphalt">
        <div className="absolute inset-x-0 top-0 h-1.5 bg-white/80" />
        <div className="road-dashes absolute inset-x-0 top-1/2 h-1.5 -translate-y-1/2" />
        <div className="absolute inset-x-0 bottom-0 h-1.5 bg-white/80" />
      </div>
    </section>
  );
}
