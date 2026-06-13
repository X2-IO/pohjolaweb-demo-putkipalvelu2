"use client";

import Image from "next/image";
import Section from "@/components/ui/Section";
import SectionHeading from "@/components/ui/SectionHeading";
import Reveal from "@/components/motion/Reveal";
import Button from "@/components/ui/Button";
import ContactCTA from "@/components/sections/ContactCTA";
import { services } from "@/data/services";
import { useLang } from "@/i18n/LanguageProvider";

/*
 * Palvelut-sivun sisältö (client): 6 palvelua pidemmillä kuvauksilla
 * + CTA. Joka toinen rivi on aseteltu peilatusti (rikkoo symmetrian).
 * Tekstit FI/EN sanakirjasta ja services.ts:stä.
 */
export default function ServicesPage() {
  const { lang, t } = useLang();

  return (
    <>
      <Section className="relative bg-bg">
        <div
          className="blueprint-grid-lg pointer-events-none absolute inset-0 opacity-40"
          aria-hidden
        />
        <div className="relative">
          {/* Otsikko + kuva rinnakkain (asymmetria) */}
          <div className="grid items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <SectionHeading
                eyebrow={t.servicesPage.eyebrow}
                title={t.servicesPage.title}
                subtitle={t.servicesPage.subtitle}
              />
            </div>
            <Reveal delay={0.1} className="lg:col-span-5">
              <div className="relative aspect-[4/3] overflow-hidden rounded-lg border border-border">
                {/* real photo — swap if needed */}
                <Image
                  src="https://images.unsplash.com/photo-1694827893591-af9b80361599?q=80&w=1200&auto=format"
                  alt="Kaksi kuparista käyttövesiputkea seinärakenteen sisällä, eristeen välissä"
                  fill
                  sizes="(max-width: 1024px) 90vw, 460px"
                  className="object-cover"
                />
              </div>
            </Reveal>
          </div>

          <div className="mt-14 space-y-px overflow-hidden rounded-2xl border border-border bg-border">
            {services.map((service, i) => (
              <Reveal key={service.slug} delay={(i % 2) * 0.06} className="bg-bg">
                <article
                  className={`flex flex-col gap-6 p-7 sm:p-9 md:flex-row md:items-start ${
                    i % 2 === 1 ? "md:flex-row-reverse" : ""
                  }`}
                >
                  {/* Ikoni + tekninen numerointi */}
                  <div className="flex flex-shrink-0 items-center gap-4 md:flex-col md:items-start">
                    <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-copper-soft text-copper-light">
                      <service.icon size={32} aria-hidden />
                    </div>
                    <span className="tech-label text-copper-light/70">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                  </div>
                  <div className={i % 2 === 1 ? "md:text-right" : ""}>
                    <h2 className="font-display text-2xl font-semibold text-text">
                      {service.title[lang]}
                    </h2>
                    <p className="mt-3 leading-relaxed text-muted">
                      {service.long[lang]}
                    </p>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>

          {/* CTA sivun lopussa */}
          <Reveal className="mt-16 max-w-2xl">
            <h2 className="font-display text-2xl font-bold text-text sm:text-3xl">
              {t.servicesPage.ctaTitle}
            </h2>
            <p className="mt-3 text-muted">{t.servicesPage.ctaText}</p>
            <div className="mt-6">
              <Button href="/yhteystiedot">{t.servicesPage.ctaButton}</Button>
            </div>
          </Reveal>
        </div>
      </Section>

      <ContactCTA />
    </>
  );
}
