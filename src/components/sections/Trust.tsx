"use client";

import Image from "next/image";
import {
  FileBadge,
  ShieldCheck,
  Award,
  HardHat,
  type LucideIcon,
} from "lucide-react";
import Section from "@/components/ui/Section";
import SectionHeading from "@/components/ui/SectionHeading";
import Reveal from "@/components/motion/Reveal";
import PressureGauge from "@/components/ui/PressureGauge";
import { useLang } from "@/i18n/LanguageProvider";

/*
 * ============================================================
 *  LUOTTAMUSELEMENTIT — DEMO-TIEDOT (PAIKKAMERKIT)
 * ============================================================
 *  Y-tunnus, vakuutukset ja sertifikaatit ovat KEKSITTYJÄ
 *  paikkamerkkejä. Korvaa ne asiakkaan oikeilla, todennetuilla
 *  tiedoilla ennen julkaisua. Painemittari heilahtaa arvoonsa.
 */
const icons: LucideIcon[] = [FileBadge, ShieldCheck, Award, HardHat];

export default function Trust() {
  const { t } = useLang();

  return (
    <Section className="bg-surface">
      <SectionHeading
        eyebrow={t.trust.eyebrow}
        title={t.trust.title}
        subtitle={t.trust.subtitle}
      />

      <div className="mt-14 grid gap-8 lg:grid-cols-12">
        {/* Painemittari-paneeli + työpöytäkuva (vasen) */}
        <Reveal className="lg:col-span-5">
          <div className="rounded-2xl border border-border bg-bg p-7">
            <PressureGauge
              value={t.trust.gauge.value}
              unit={t.trust.gauge.unit}
              label={t.trust.gauge.label}
              className="mx-auto max-w-xs"
            />
            <p className="mt-4 text-center text-xs italic text-muted/70">
              {t.trust.gauge.caption}
            </p>
            <div className="relative mt-6 aspect-[16/9] overflow-hidden rounded-lg border border-border">
              {/* real photo — swap if needed */}
              <Image
                src="https://images.unsplash.com/photo-1454988501794-2992f706932e?q=80&w=1200&auto=format"
                alt="Putkimestarin työpöytä: messinkiosia, liittimiä, mittari ja työkaluja"
                fill
                sizes="(max-width: 1024px) 90vw, 400px"
                className="object-cover"
              />
            </div>
          </div>
        </Reveal>

        {/* Luvat & pätevyydet (oikea) */}
        <div className="grid gap-px self-start overflow-hidden rounded-2xl border border-border bg-border sm:grid-cols-2 lg:col-span-7">
          {/* DEMO: alla olevat arvot ovat paikkamerkkejä */}
          {t.trust.items.map((item, i) => {
            const Icon = icons[i];
            return (
              <Reveal key={item.label} delay={(i % 2) * 0.08} className="bg-bg">
                <div className="flex h-full items-start gap-4 p-7">
                  <span className="inline-flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-md bg-copper-soft text-copper-light">
                    <Icon size={24} aria-hidden />
                  </span>
                  <div>
                    <p className="tech-label text-muted">{item.label}</p>
                    <p className="mt-1 font-display text-lg font-semibold text-text">
                      {item.value}
                    </p>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>

      {/* DEMO-merkintä näkyvästi käyttäjälle */}
      <p className="mt-8 text-sm italic text-muted">{t.trust.demoNote}</p>
    </Section>
  );
}
