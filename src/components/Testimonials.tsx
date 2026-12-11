"use client";

import { AnimatePresence, motion } from "motion/react";
import { ChevronLeft, ChevronRight, MessageCircle, Quote, Star } from "lucide-react";
import { useEffect, useState } from "react";
import { SectionTitle } from "./Sections";
import { Reveal } from "./motion";
import { testimonials, waLink } from "@/lib/site";

export default function Testimonials() {
  const [index, setIndex] = useState(0);
  const [dir, setDir] = useState(1);
  const [paused, setPaused] = useState(false);
  const n = testimonials.length;

  const go = (d: number) => {
    setDir(d);
    setIndex((i) => (i + d + n) % n);
  };

  useEffect(() => {
    if (paused) return;
    const t = setInterval(() => {
      setDir(1);
      setIndex((i) => (i + 1) % n);
    }, 6000);
    return () => clearInterval(t);
  }, [paused, n]);

  const t = testimonials[index];

  return (
    <section id="temoignages" className="relative overflow-hidden bg-white py-24 sm:py-32">
      <div className="absolute left-1/2 top-0 h-px w-2/3 -translate-x-1/2 bg-gradient-to-r from-transparent via-slate-200 to-transparent" />
      <div className="mx-auto grid max-w-7xl gap-14 px-5 lg:grid-cols-[1fr_1.3fr] lg:items-center">
        <div>
          <SectionTitle
            kicker="Témoignages"
            title={
              <>
                Ils nous font <span className="text-navy-600">confiance</span>
              </>
            }
            text="Promoteurs, entreprises, collectivités et particuliers : découvrez ce que nos clients disent de notre travail."
          />
          <Reveal delay={0.15}>
            <div className="mt-8 flex items-center gap-4">
              <div className="flex -space-x-3">
                {testimonials.map((p) => (
                  <span
                    key={p.name}
                    className="grid h-11 w-11 place-items-center rounded-full bg-navy-700 font-display text-sm font-bold text-white ring-4 ring-white"
                  >
                    {p.name.replace(/[^A-Z]/g, "").slice(0, 2)}
                  </span>
                ))}
              </div>
              <div>
                <div className="flex text-brand-yellow">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star key={i} className="h-4 w-4 fill-current" />
                  ))}
                </div>
                <p className="text-sm font-semibold text-slate-600">Clients satisfiés</p>
              </div>
            </div>
            <a
              href={waLink("Bonjour HELIHOU SARL, je souhaite laisser un témoignage sur vos services : ")}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-8 inline-flex items-center gap-2 rounded-full border-2 border-navy-700 px-6 py-3 font-bold text-navy-700 transition hover:bg-navy-700 hover:text-white"
            >
              <MessageCircle className="h-5 w-5" /> Laisser un témoignage
            </a>
          </Reveal>
        </div>

        <Reveal delay={0.1}>
          <div
            className="relative"
            onMouseEnter={() => setPaused(true)}
            onMouseLeave={() => setPaused(false)}
          >
            <div className="absolute -inset-3 rotate-2 rounded-[2.2rem] bg-brand-yellow/80" />
            <div className="relative min-h-[22rem] overflow-hidden rounded-[2rem] bg-navy-800 p-8 text-white shadow-2xl sm:p-12">
              <Quote className="absolute right-8 top-8 h-20 w-20 text-white/10" />
              <AnimatePresence mode="wait" custom={dir}>
                <motion.figure
                  key={index}
                  custom={dir}
                  initial={{ opacity: 0, x: dir * 60 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: dir * -60 }}
                  transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                >
                  <div className="flex text-brand-yellow">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star key={i} className={`h-5 w-5 ${i < t.rating ? "fill-current" : "opacity-30"}`} />
                    ))}
                  </div>
                  <blockquote className="mt-6 font-display text-2xl font-semibold leading-snug sm:text-3xl">
                    « {t.text} »
                  </blockquote>
                  <figcaption className="mt-8 flex items-center gap-4">
                    <span className="grid h-12 w-12 place-items-center rounded-full bg-brand-orange font-display font-bold">
                      {t.name.replace(/[^A-Z]/g, "").slice(0, 2)}
                    </span>
                    <span>
                      <span className="block font-bold">{t.name}</span>
                      <span className="text-sm text-navy-100/70">{t.role}</span>
                    </span>
                  </figcaption>
                </motion.figure>
              </AnimatePresence>

              <div className="mt-10 flex items-center justify-between">
                <div className="flex gap-2">
                  {testimonials.map((_, i) => (
                    <button
                      key={i}
                      aria-label={`Témoignage ${i + 1}`}
                      onClick={() => {
                        setDir(i > index ? 1 : -1);
                        setIndex(i);
                      }}
                      className={`h-2 rounded-full transition-all ${i === index ? "w-8 bg-brand-yellow" : "w-2 bg-white/30"}`}
                    />
                  ))}
                </div>
                <div className="flex gap-2">
                  <button
                    onClick={() => go(-1)}
                    aria-label="Précédent"
                    className="grid h-11 w-11 place-items-center rounded-full border border-white/20 transition hover:bg-white hover:text-navy-900"
                  >
                    <ChevronLeft />
                  </button>
                  <button
                    onClick={() => go(1)}
                    aria-label="Suivant"
                    className="grid h-11 w-11 place-items-center rounded-full bg-brand-orange transition hover:bg-brand-orange-dark"
                  >
                    <ChevronRight />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
