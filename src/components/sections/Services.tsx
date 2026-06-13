"use client";

import Image from "next/image";
import Section from "@/components/ui/Section";
import ServiceCard from "@/components/ui/ServiceCard";
import Reveal from "@/components/motion/Reveal";
import { services } from "@/data/services";
import { useLang } from "@/i18n/LanguageProvider";

/*
 * Palvelut-osio etusivulla: asymmetrinen otsikko + kuparikuva
 * (kuva vuotaa oikeasta reunasta yli = grid-break), alla 6 korttia
 * venttiilihoverilla. Sisältö src/data/services.ts (kaksikielinen).
 */
export default function Services() {
  const { lang, t } = useLang();

  return (
    <Section id="palvelut" className="relative overflow-hidden bg-bg">
      {/* Ylärivi: otsikko vasemmalla, kuva oikealla (bleed) */}
      <div className="grid items-end gap-10 lg:grid-cols-12">
        <Reveal className="lg:col-span-6">
          <p className="tech-label mb-4 flex items-center gap-3 text-copper-light">
            <span className="h-px w-8 bg-copper" aria-hidden />
            {t.services.eyebrow}
          </p>
          <h2 className="font-display text-4xl font-bold leading-[1.05] text-text sm:text-5xl">
            {t.services.title}
          </h2>
          <p className="mt-5 max-w-lg text-lg leading-relaxed text-muted">
            {t.services.subtitle}
          </p>
        </Reveal>

        <Reveal delay={0.1} className="lg:col-span-6">
          <div className="relative aspect-[16/10] overflow-hidden rounded-lg border border-border lg:-mr-12">
            {/* real photo — swap if needed */}
            <Image
              src="https://images.unsplash.com/photo-1769376695235-d3253548a5d7?q=80&w=1600&auto=format"
              alt="Kuparisten putkien mutkat ja kulmaliitokset patinanvihreää taustaa vasten"
              fill
              sizes="(max-width: 1024px) 90vw, 560px"
              className="object-cover"
            />
          </div>
        </Reveal>
      </div>

      {/* Korttiruudukko */}
      <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {services.map((service, i) => (
          <Reveal key={service.slug} delay={(i % 3) * 0.08}>
            <ServiceCard
              icon={service.icon}
              title={service.title[lang]}
              description={service.short[lang]}
            />
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
