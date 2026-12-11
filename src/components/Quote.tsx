"use client";

import { Clock, Mail, MapPin, MessageCircle, Phone, Send } from "lucide-react";
import { useState, type FormEvent } from "react";
import { SectionTitle } from "./Sections";
import { Reveal } from "./motion";
import { services, site, waLink } from "@/lib/site";

const inputCls =
  "w-full rounded-xl border border-white/15 bg-white/5 px-4 py-3.5 text-white placeholder:text-navy-100/40 outline-none transition focus:border-brand-yellow focus:bg-white/10 focus:ring-4 focus:ring-brand-yellow/15";

export default function QuoteSection() {
  const [form, setForm] = useState({
    nom: "",
    tel: "",
    service: services[0].title,
    lieu: "",
    details: "",
  });

  const set = (k: keyof typeof form) => (e: { target: { value: string } }) =>
    setForm((f) => ({ ...f, [k]: e.target.value }));

  const submit = (e: FormEvent) => {
    e.preventDefault();
    const msg = [
      "Bonjour HELIHOU SARL 👋",
      "Je souhaite obtenir un devis.",
      "",
      `👤 Nom : ${form.nom}`,
      `📞 Téléphone : ${form.tel}`,
      `🛠️ Service : ${form.service}`,
      form.lieu && `📍 Lieu du chantier : ${form.lieu}`,
      form.details && `📝 Détails : ${form.details}`,
    ]
      .filter(Boolean)
      .join("\n");
    window.open(waLink(msg), "_blank", "noopener,noreferrer");
  };

  return (
    <section id="devis" className="grain relative overflow-hidden bg-navy-950 py-24 sm:py-32">
      <div className="absolute -right-40 -top-40 h-[30rem] w-[30rem] rounded-full bg-navy-600/40 blur-[120px]" />
      <div className="absolute -bottom-40 -left-20 h-80 w-80 rounded-full bg-brand-orange/20 blur-[100px]" />

      <div className="relative mx-auto grid max-w-7xl gap-14 px-5 lg:grid-cols-[1fr_1.2fr]">
        <div>
          <SectionTitle
            light
            kicker="Devis gratuit"
            title={
              <>
                Parlons de votre projet <span className="text-[#25D366]">sur WhatsApp</span>
              </>
            }
            text="Remplissez ce formulaire : votre demande est envoyée directement sur notre WhatsApp, avec tous les détails. Réponse rapide garantie."
          />

          <Reveal delay={0.15}>
            <ul className="mt-10 space-y-5">
              {[
                { Icon: Phone, label: "Téléphone / WhatsApp", value: site.phoneDisplay, href: `tel:+${site.whatsapp}` },
                { Icon: MapPin, label: "Adresse", value: site.address },
                { Icon: Clock, label: "Horaires", value: site.hours },
                { Icon: Mail, label: "E-mail", value: site.email, href: `mailto:${site.email}` },
              ].map(({ Icon, label, value, href }) => (
                <li key={label} className="flex gap-4">
                  <span className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-white/10 text-brand-yellow ring-1 ring-white/10">
                    <Icon className="h-5 w-5" />
                  </span>
                  <div>
                    <p className="text-xs font-bold uppercase tracking-wider text-navy-100/50">{label}</p>
                    {href ? (
                      <a href={href} className="font-semibold text-white hover:text-brand-yellow">
                        {value}
                      </a>
                    ) : (
                      <p className="font-semibold text-white">{value}</p>
                    )}
                  </div>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>

        <Reveal delay={0.1}>
          <form
            onSubmit={submit}
            className="rounded-[2rem] border border-white/10 bg-white/[0.04] p-7 shadow-2xl backdrop-blur-xl sm:p-10"
          >
            <div className="grid gap-5 sm:grid-cols-2">
              <label className="block">
                <span className="mb-2 block text-sm font-semibold text-navy-100">Nom complet *</span>
                <input required value={form.nom} onChange={set("nom")} placeholder="Ex. Kouassi Jean" className={inputCls} />
              </label>
              <label className="block">
                <span className="mb-2 block text-sm font-semibold text-navy-100">Téléphone *</span>
                <input
                  required
                  type="tel"
                  value={form.tel}
                  onChange={set("tel")}
                  placeholder="07 00 00 00 00"
                  className={inputCls}
                />
              </label>
              <label className="block">
                <span className="mb-2 block text-sm font-semibold text-navy-100">Service souhaité</span>
                <select value={form.service} onChange={set("service")} className={`${inputCls} [&>option]:text-navy-900`}>
                  {services.map((s) => (
                    <option key={s.title}>{s.title}</option>
                  ))}
                  <option>Autre</option>
                </select>
              </label>
              <label className="block">
                <span className="mb-2 block text-sm font-semibold text-navy-100">Lieu du chantier</span>
                <input value={form.lieu} onChange={set("lieu")} placeholder="Ex. Yamoussoukro, Habitat" className={inputCls} />
              </label>
              <label className="block sm:col-span-2">
                <span className="mb-2 block text-sm font-semibold text-navy-100">Détails du projet</span>
                <textarea
                  rows={5}
                  value={form.details}
                  onChange={set("details")}
                  placeholder="Quantités, dimensions, longueur de voie, délais souhaités…"
                  className={`${inputCls} resize-none`}
                />
              </label>
            </div>
            <button
              type="submit"
              className="group mt-7 flex w-full items-center justify-center gap-3 rounded-full bg-[#25D366] py-4 font-bold text-white shadow-xl shadow-[#25D366]/25 transition hover:-translate-y-0.5 hover:bg-[#1fb957]"
            >
              <MessageCircle className="h-5 w-5 shrink-0" />
              <span>
                Envoyer ma demande<span className="hidden sm:inline"> sur WhatsApp</span>
              </span>
              <Send className="h-4 w-4 shrink-0 transition group-hover:translate-x-1" />
            </button>
            <p className="mt-4 text-center text-xs text-navy-100/50">
              Gratuit et sans engagement · Vos informations ne sont utilisées que pour vous répondre.
            </p>
          </form>
        </Reveal>
      </div>
    </section>
  );
}
