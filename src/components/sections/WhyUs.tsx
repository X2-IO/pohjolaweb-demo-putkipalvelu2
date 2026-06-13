"use client";

import {
  BadgeCheck,
  ClipboardCheck,
  ShieldCheck,
  type LucideIcon,
} from "lucide-react";
import Section from "@/components/ui/Section";
import SectionHeading from "@/components/ui/SectionHeading";
import Reveal from "@/components/motion/Reveal";
import { useLang } from "@/i18n/LanguageProvider";

/*
 * "Miksi me" -osio: 3 saraketta, ikoni + tekninen numerointi.
 * Tekstit sanakirjasta (FI/EN); ikonit kytketään järjestyksessä.
 */
const icons: LucideIcon[] = [BadgeCheck, ClipboardCheck, ShieldCheck];

export default function WhyUs() {
  const { t } = useLang();

  return (
    <Section className="bg-surface">
      <SectionHeading
        eyebrow={t.whyUs.eyebrow}
        title={t.whyUs.title}
        subtitle={t.whyUs.subtitle}
      />

      <div className="mt-14 grid gap-px overflow-hidden rounded-2xl border border-border bg-border sm:grid-cols-3">
        {t.whyUs.items.map((reason, i) => {
          const Icon = icons[i];
          return (
            <Reveal key={reason.title} delay={i * 0.1} className="bg-bg">
              <div className="flex h-full flex-col p-8">
                <div className="flex items-center justify-between">
                  <span className="inline-flex h-14 w-14 items-center justify-center rounded-xl bg-copper-soft text-copper-light">
                    <Icon size={28} aria-hidden />
                  </span>
                  <span className="tech-label text-copper-light/70">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                </div>
                <h3 className="mt-6 font-display text-xl font-semibold text-text">
                  {reason.title}
                </h3>
                <p className="mt-3 leading-relaxed text-muted">
                  {reason.description}
                </p>
              </div>
            </Reveal>
          );
        })}
      </div>
    </Section>
  );
}
