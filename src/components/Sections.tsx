"use client";

import Image from "next/image";
import { motion, useScroll, useTransform } from "motion/react";
import { ArrowUpRight, CircleCheck, Gem, Settings, ShieldCheck, Users } from "lucide-react";
import { useRef } from "react";
import { Counter, Reveal, Stagger, StaggerItem } from "./motion";
import { gallery, site, stats, steps, values, waLink } from "@/lib/site";

export function SectionTitle({
  kicker,
  title,
  text,
  light = false,
  center = false,
}: {
  kicker: string;
  title: React.ReactNode;
  text?: string;
  light?: boolean;
  center?: boolean;
}) {
  return (
    <Reveal className={center ? "mx-auto max-w-3xl text-center" : "max-w-3xl"}>
      <span className="inline-flex items-center gap-3 text-sm font-bold uppercase tracking-[0.2em] text-brand-orange">
        <span className="h-0.5 w-8 bg-brand-orange" /> {kicker}
      </span>
      <h2
        className={`mt-4 font-display text-4xl font-black leading-[1.05] tracking-tight sm:text-5xl ${
          light ? "text-white" : "text-navy-900"
        }`}
      >
        {title}
      </h2>
      {text && (
        <p className={`mt-5 text-lg leading-relaxed ${light ? "text-navy-100/75" : "text-slate-600"}`}>{text}</p>
      )}
    </Reveal>
  );
}

/* ---------------- Bandeau défilant ---------------- */
export function Marquee() {
  const words = [
    "Construction routière",
    "Poteaux en béton",
    "Briques & parpaings",
    "Assainissement",
    "Terrassement",
    "VRD",
  ];
  const row = [...words, ...words];
  return (
    <div className="relative overflow-hidden bg-brand-yellow py-4">
      <div className="animate-marquee flex w-max gap-10 whitespace-nowrap">
        {row.map((w, i) => (
          <span key={i} className="flex items-center gap-10 font-display text-xl font-extrabold uppercase italic text-navy-900">
            {w} <span className="h-2.5 w-2.5 rotate-45 bg-navy-900" />
          </span>
        ))}
      </div>
    </div>
  );
}

/* ---------------- À propos ---------------- */
const valueIcons = [Gem, ShieldCheck, Settings, Users];

export function About() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], [60, -60]);

  return (
    <section id="apropos" className="relative overflow-hidden bg-white py-24 sm:py-32">
      <div className="mx-auto grid max-w-7xl items-center gap-16 px-5 lg:grid-cols-2">
        <div ref={ref} className="relative mb-10 lg:mb-0">
          <Reveal x={-40} y={0}>
            <div className="relative aspect-[4/3] overflow-hidden rounded-[2rem] shadow-2xl shadow-navy-900/20">
              <Image src="/images/briques.webp" alt="Briques fabriquées par HELIHOU SARL" fill sizes="(min-width:1024px) 50vw, 100vw" className="object-cover" />
              <div className="absolute inset-0 bg-gradient-to-tr from-navy-900/60 via-transparent to-transparent" />
            </div>
          </Reveal>
          <motion.div
            style={{ y }}
            className="absolute -bottom-8 -right-4 w-56 rounded-3xl bg-navy-700 p-6 text-white shadow-2xl sm:right-6"
          >
            <p className="font-display text-5xl font-black text-brand-yellow">
              <Counter to={2020} />
            </p>
            <p className="mt-1 text-sm font-semibold text-navy-100">Au service des chantiers ivoiriens depuis notre création</p>
          </motion.div>
          <div className="hazard absolute -left-4 -top-4 -z-10 h-32 w-32 rounded-3xl opacity-90" />
        </div>

        <div>
          <SectionTitle
            kicker="Qui sommes-nous"
            title={
              <>
                Votre partenaire pour vos <span className="text-navy-600">projets de construction</span>
              </>
            }
            text={`HELIHOU SARL est une entreprise ivoirienne de BTP installée à ${site.city}, entre la Basilique et l'hôtel Onyx. Nous réalisons des travaux routiers et fabriquons nous-mêmes les matériaux essentiels de vos chantiers : poteaux en béton armé et briques de qualité.`}
          />
          <Reveal delay={0.1}>
            <p className="mt-4 text-slate-600">
              En maîtrisant toute la chaîne, de la production à la mise en œuvre, nous garantissons des ouvrages
              solides, livrés dans les délais et au juste prix, pour les collectivités, les entreprises et les
              particuliers.
            </p>
          </Reveal>
          <Stagger className="mt-10 grid gap-4 sm:grid-cols-2">
            {values.map((v, i) => {
              const Icon = valueIcons[i];
              return (
                <StaggerItem key={v.title}>
                  <div className="group flex h-full gap-4 rounded-2xl border border-slate-100 bg-concrete/60 p-5 transition hover:-translate-y-1 hover:border-navy-100 hover:bg-white hover:shadow-xl hover:shadow-navy-900/5">
                    <span className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-navy-700 text-brand-yellow transition group-hover:rotate-6 group-hover:bg-brand-orange group-hover:text-white">
                      <Icon className="h-6 w-6" />
                    </span>
                    <div>
                      <h3 className="font-display text-lg font-extrabold text-navy-900">{v.title}</h3>
                      <p className="text-sm text-slate-600">{v.text}</p>
                    </div>
                  </div>
                </StaggerItem>
              );
            })}
          </Stagger>
        </div>
      </div>
    </section>
  );
}

/* ---------------- Chiffres ---------------- */
export function Stats() {
  return (
    <section className="relative bg-navy-700 py-16">
      <Stagger className="mx-auto grid max-w-7xl grid-cols-2 gap-8 px-5 lg:grid-cols-4">
        {stats.map((s) => (
          <StaggerItem key={s.label} className="border-l-4 border-brand-orange pl-5">
            <p className="font-display text-4xl font-black text-white sm:text-5xl">
              <Counter to={s.value} suffix={s.suffix} />
            </p>
            <p className="mt-1 text-sm font-semibold uppercase tracking-wider text-navy-100/80">{s.label}</p>
          </StaggerItem>
        ))}
      </Stagger>
    </section>
  );
}

/* ---------------- Focus poteaux ---------------- */
export function PolesFocus() {
  const points = [
    "Poteaux pour réseaux électriques et télécoms",
    "Différentes dimensions selon vos besoins",
    "Fabrication selon les normes",
    "Résistants et durables",
  ];
  return (
    <section className="relative overflow-hidden bg-navy-900 py-24 sm:py-28">
      <div className="absolute inset-y-0 right-0 hidden w-1/2 lg:block">
        <Image src="/images/poteaux.webp" alt="" fill sizes="50vw" className="object-cover opacity-60" />
        <div className="absolute inset-0 bg-gradient-to-r from-navy-900 via-navy-900/40 to-transparent" />
      </div>
      <div className="relative mx-auto max-w-7xl px-5">
        <div className="max-w-xl">
          <SectionTitle
            light
            kicker="Notre spécialité"
            title={
              <>
                Poteaux en béton <span className="text-brand-yellow">de qualité</span>
              </>
            }
            text="Fabriqués dans notre unité de production et implantés par nos équipes, nos poteaux en béton armé équipent les réseaux électriques et télécoms de la région."
          />
          <Stagger className="mt-8 space-y-3">
            {points.map((p) => (
              <StaggerItem key={p} className="flex items-center gap-3 rounded-xl bg-white/5 px-5 py-4 ring-1 ring-white/10 backdrop-blur">
                <span className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-brand-yellow text-navy-900">
                  <CircleCheck className="h-4 w-4" />
                </span>
                <span className="font-semibold text-white">{p}</span>
              </StaggerItem>
            ))}
          </Stagger>
          <Reveal delay={0.2}>
            <a
              href={waLink("Bonjour HELIHOU SARL, je souhaite commander des poteaux en béton. Quantité / dimensions : ")}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-10 inline-flex items-center gap-2 rounded-full bg-brand-orange px-7 py-4 font-bold text-white shadow-xl shadow-brand-orange/30 transition hover:-translate-y-1"
            >
              Commander des poteaux <ArrowUpRight className="h-5 w-5" />
            </a>
          </Reveal>
        </div>
        <div className="relative mt-12 aspect-video overflow-hidden rounded-3xl lg:hidden">
          <Image src="/images/poteaux.webp" alt="Poteaux en béton" fill sizes="100vw" className="object-cover" />
        </div>
      </div>
    </section>
  );
}

/* ---------------- Réalisations ---------------- */
export function Gallery() {
  return (
    <section id="realisations" className="bg-white py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5">
        <SectionTitle
          center
          kicker="Réalisations"
          title="Nos productions sur le terrain"
          text="Un aperçu de notre unité de fabrication et de nos chantiers à Yamoussoukro et alentours."
        />
        <div className="mt-16 grid gap-6 md:grid-cols-3 md:grid-rows-2">
          {gallery.map((g, i) => (
            <Reveal
              key={g.src}
              delay={i * 0.1}
              className={i === 0 ? "md:col-span-2 md:row-span-2" : ""}
            >
              <figure className="group relative h-72 overflow-hidden rounded-3xl md:h-full md:min-h-64">
                <Image
                  src={g.src}
                  alt={g.title}
                  fill
                  sizes={i === 0 ? "(min-width:768px) 66vw, 100vw" : "(min-width:768px) 33vw, 100vw"}
                  className="object-cover transition duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-navy-950/85 via-navy-950/10 to-transparent" />
                <figcaption className="absolute bottom-0 left-0 p-6">
                  <span className="rounded-full bg-brand-yellow px-3 py-1 text-xs font-bold uppercase text-navy-900">{g.tag}</span>
                  <p className="mt-3 font-display text-2xl font-extrabold text-white">{g.title}</p>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------------- Processus ---------------- */
export function Process() {
  return (
    <section className="relative overflow-hidden bg-concrete py-24 sm:py-28">
      <div className="mx-auto max-w-7xl px-5">
        <SectionTitle center kicker="Comment ça marche" title="Votre projet en 4 étapes" />
        <div className="relative mt-16">
          <div className="absolute left-0 right-0 top-8 hidden h-3 rounded-full bg-asphalt lg:block">
            <div className="road-dashes absolute inset-x-2 top-1/2 h-1 -translate-y-1/2" />
          </div>
          <Stagger className="grid gap-10 lg:grid-cols-4">
            {steps.map((s, i) => (
              <StaggerItem key={s.title} className="relative text-center">
                <span className="relative z-10 mx-auto grid h-16 w-16 place-items-center rounded-full bg-brand-orange font-display text-2xl font-black text-white shadow-xl shadow-brand-orange/40 ring-8 ring-concrete">
                  {i + 1}
                </span>
                <h3 className="mt-6 font-display text-xl font-extrabold text-navy-900">{s.title}</h3>
                <p className="mx-auto mt-2 max-w-xs text-slate-600">{s.text}</p>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </div>
    </section>
  );
}
