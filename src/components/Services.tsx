"use client";

import { ArrowUpRight, Check } from "lucide-react";
import { MotionConfig } from "motion/react";
import type { ReactNode } from "react";
import { ServiceGlyph } from "./Icons";
import { Reveal } from "./motion";
import { SectionTitle } from "./Sections";
import { BlocksArt, PolesArt, RoadArt } from "./ServiceArt";
import { services, waLink } from "@/lib/site";

type Service = (typeof services)[number];

const quoteLink = (s: Service) => waLink(`Bonjour HELIHOU SARL, je souhaite un devis pour : ${s.title}.`);

/** « Visite & métré, devis détaillé, suivi de chantier » */
const listPoints = (points: string[]) =>
  points.map((p, i) => (i === 0 ? p : p.charAt(0).toLowerCase() + p.slice(1))).join(", ");

const tones = {
  navy: {
    card: "bg-navy-800 text-white",
    text: "text-navy-100",
    check: "text-brand-yellow",
    button: "bg-brand-yellow text-navy-900 hover:bg-white",
  },
  yellow: {
    card: "bg-brand-yellow text-navy-900",
    text: "text-navy-900",
    check: "text-navy-900",
    button: "bg-navy-900 text-white hover:bg-navy-700",
  },
  light: {
    card: "bg-navy-100 text-navy-900",
    text: "text-navy-900",
    check: "text-navy-600",
    button: "bg-navy-900 text-white hover:bg-navy-700",
  },
};

function MainService({
  service,
  tone,
  art,
  wide = false,
}: {
  service: Service;
  tone: keyof typeof tones;
  art: ReactNode;
  wide?: boolean;
}) {
  const t = tones[tone];
  return (
    <article className={`flex h-full flex-col overflow-hidden rounded-3xl ${t.card}`}>
      {art}
      <div className={`flex flex-1 flex-col p-7 sm:p-9 ${wide ? "md:grid md:grid-cols-[1.3fr_1fr] md:gap-x-10" : ""}`}>
        <div>
          <h3 className="font-display text-3xl font-extrabold leading-tight tracking-tight">{service.title}</h3>
          <p className={`mt-3 leading-relaxed ${t.text}`}>{service.text}</p>
        </div>
        <ul className={`mt-5 space-y-2.5 ${wide ? "md:mt-1.5" : ""}`}>
          {service.points.map((p) => (
            <li key={p} className="flex items-start gap-2.5 text-sm font-semibold">
              <Check className={`mt-0.5 h-4 w-4 shrink-0 ${t.check}`} strokeWidth={3} /> {p}
            </li>
          ))}
        </ul>
        <div className={`mt-auto pt-7 ${wide ? "md:col-span-2" : ""}`}>
          <a
            href={quoteLink(service)}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Demander un devis : ${service.title}`}
            className={`group inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-bold transition-colors ${t.button}`}
          >
            Demander un devis
            <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          </a>
        </div>
      </div>
    </article>
  );
}

export default function Services() {
  const [road, poles, bricks, ...others] = services;

  return (
    <MotionConfig reducedMotion="user">
      <section id="services" className="bg-concrete py-24 sm:py-32">
        <div className="mx-auto max-w-7xl px-5">
          <SectionTitle
            kicker="Nos services"
            title="Du terrain à la route, nous construisons solide."
            text="Nous fabriquons les poteaux et les briques, et nous réalisons les travaux."
          />

          <div className="mt-14 grid gap-5 md:grid-cols-2 lg:grid-cols-12">
            <Reveal className="md:col-span-2 lg:col-span-7">
              <MainService
                service={road}
                tone="navy"
                wide
                art={
                  <div className="px-5 pt-8 sm:px-9">
                    <RoadArt />
                  </div>
                }
              />
            </Reveal>

            <Reveal className="lg:col-span-5" delay={0.1}>
              <MainService
                service={poles}
                tone="yellow"
                art={
                  <div className="aspect-[46/31] lg:aspect-auto lg:min-h-72 lg:flex-1">
                    <PolesArt />
                  </div>
                }
              />
            </Reveal>

            <Reveal className="lg:col-span-5">
              <MainService
                service={bricks}
                tone="light"
                art={
                  <div className="aspect-[46/31] px-6 pt-7">
                    <BlocksArt />
                  </div>
                }
              />
            </Reveal>

            <Reveal className="md:col-span-2 lg:col-span-7" delay={0.1}>
              <div className="flex h-full flex-col rounded-3xl bg-white px-7 sm:px-9">
                {others.map((s) => (
                  <a
                    key={s.title}
                    href={quoteLink(s)}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Demander un devis : ${s.title}`}
                    className="group flex flex-1 items-center gap-5 border-b border-slate-200 py-8 last:border-b-0 sm:gap-7"
                  >
                    <span className="flex min-w-0 flex-1 items-start gap-5 sm:gap-7">
                      <ServiceGlyph name={s.icon} className="h-9 w-9 shrink-0 text-navy-600 sm:h-11 sm:w-11" />
                      <span className="min-w-0">
                      <span className="block font-display text-xl font-extrabold text-navy-900 sm:text-2xl">{s.title}</span>
                      <span className="mt-2 block leading-relaxed text-slate-600">{s.text}</span>
                      <span className="mt-3 block text-sm font-semibold text-navy-700">{listPoints(s.points)}</span>
                      </span>
                    </span>
                    <span className="hidden h-12 w-12 shrink-0 place-items-center rounded-full border border-slate-300 text-navy-900 transition-colors group-hover:border-navy-900 group-hover:bg-navy-900 group-hover:text-white sm:grid">
                      <ArrowUpRight className="h-5 w-5" />
                    </span>
                  </a>
                ))}
              </div>
            </Reveal>
          </div>
        </div>
      </section>
    </MotionConfig>
  );
}
