"use client";

import { Star, Quote } from "lucide-react";
import Section from "@/components/ui/Section";
import SectionHeading from "@/components/ui/SectionHeading";
import Reveal from "@/components/motion/Reveal";
import { useLang } from "@/i18n/LanguageProvider";

/*
 * ============================================================
 *  ASIAKASARVOSTELUT — DEMO (KEKSITYT PALAUTTEET)
 * ============================================================
 *  Nimet ja arvostelutekstit ovat paikkamerkkejä. Korvaa ne
 *  asiakkaan oikeilla, luvallisilla arvosteluilla ennen julkaisua.
 *  Kortit kallistuvat hieman vuorotellen (rikkoo AI-symmetrian).
 */
export default function Testimonials() {
  const { t } = useLang();

  // Pieni, vuorotteleva kallistus paperikorteille
  const tilt = ["sm:-rotate-1", "sm:rotate-1", "sm:-rotate-1"];

  return (
    <Section className="bg-bg">
      <SectionHeading
        eyebrow={t.testimonials.eyebrow}
        title={t.testimonials.title}
        subtitle={t.testimonials.subtitle}
      />

      <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {t.testimonials.items.map((item, i) => (
          <Reveal key={item.name} delay={(i % 3) * 0.1}>
            <figure
              className={`relative flex h-full flex-col rounded-lg border border-border bg-paper p-7 text-ink shadow-[0_18px_40px_-24px_rgba(0,0,0,0.7)] transition-transform duration-300 hover:rotate-0 ${tilt[i % 3]}`}
            >
              <Quote
                className="absolute right-5 top-5 text-copper/30"
                size={34}
                aria-hidden
              />
              {/* Tähtiarvio 5/5 */}
              <div className="mb-4 flex gap-1 text-copper" aria-label="5 / 5">
                {Array.from({ length: 5 }).map((_, s) => (
                  <Star key={s} size={18} fill="currentColor" aria-hidden />
                ))}
              </div>
              <blockquote className="flex-1 font-display text-lg leading-relaxed text-ink/90">
                “{item.text}”
              </blockquote>
              <figcaption className="tech-label mt-6 text-ink/60">
                {item.name}
              </figcaption>
            </figure>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
