"use client";

import { useRef } from "react";
import Image from "next/image";
import Section from "@/components/ui/Section";
import Reveal from "@/components/motion/Reveal";
import BrandStamp from "@/components/ui/BrandStamp";
import { gsap, useGSAP } from "@/lib/gsap";
import { site } from "@/data/site";
import { useLang } from "@/i18n/LanguageProvider";

/*
 * ============================================================
 *  TARINA / PERINTÖ — perustajan ääni + itsepiirtyvä kaavio
 * ============================================================
 *  Kantaa "Meistä"-ankkurin (#meista). Oikealla patinakuva ja sen
 *  päällä sinikopiokortti, jonka putkikaavio PIIRTYY ITSE
 *  (stroke-dashoffset) osion tullessa näkyviin. Vain transform/
 *  opacity-pohjainen; matchMedia + prefers-reduced-motion.
 */
export default function Heritage() {
  const { t } = useLang();
  const root = useRef<HTMLDivElement>(null);
  const schematic = useRef<SVGPathElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      const path = schematic.current;
      if (!path) return;
      const len = path.getTotalLength();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.set(path, { strokeDasharray: len, strokeDashoffset: len });
        gsap
          .timeline({
            scrollTrigger: { trigger: root.current, start: "top 70%", once: true },
          })
          .to(path, { strokeDashoffset: 0, duration: 2, ease: "power1.inOut" })
          .from(
            ".schematic-mark",
            { opacity: 0, scale: 0, transformOrigin: "center", stagger: 0.15, duration: 0.4, ease: "back.out(2)" },
            0.6,
          );
      });

      mm.add("(prefers-reduced-motion: reduce)", () => {
        gsap.set(path, { strokeDashoffset: 0 });
      });
    },
    { scope: root },
  );

  return (
    <Section id="meista" className="relative overflow-hidden bg-bg">
      <div
        className="blueprint-grid pointer-events-none absolute inset-0 opacity-30"
        aria-hidden
      />

      <div ref={root} className="relative grid gap-12 lg:grid-cols-12 lg:gap-10">
        {/* Tarina (vasen) */}
        <div className="lg:col-span-7">
          <Reveal>
            <p className="tech-label mb-4 flex items-center gap-3 text-copper-light">
              <span className="h-px w-8 bg-copper" aria-hidden />
              {t.heritage.eyebrow}
            </p>
            <h2 className="font-display text-4xl font-bold leading-[1.05] text-text sm:text-5xl">
              {t.heritage.title}
            </h2>
            <p className="mt-6 text-xl leading-relaxed text-text/90">
              {t.heritage.lead}
            </p>
          </Reveal>

          {t.heritage.paragraphs.map((para, i) => (
            <Reveal key={i} delay={0.05 * (i + 1)}>
              <p className="mt-5 leading-relaxed text-muted">{para}</p>
            </Reveal>
          ))}

          {/* Perustajan sitaatti */}
          <Reveal delay={0.1}>
            <blockquote className="mt-8 border-l-2 border-copper pl-6">
              <p className="font-display text-2xl font-medium italic leading-snug text-text">
                “{t.heritage.quote}”
              </p>
              <footer className="tech-label mt-3 text-copper-light">
                {t.heritage.quoteAuthor}
              </footer>
            </blockquote>
          </Reveal>

          {/* Statit */}
          <div className="mt-10 grid grid-cols-3 gap-6 border-t border-border pt-8">
            {t.heritage.stats.map((stat, i) => (
              <Reveal key={stat.label} delay={i * 0.08}>
                <p className="font-display text-3xl font-bold text-copper-light sm:text-4xl">
                  {stat.value}
                </p>
                <p className="mt-1 text-sm leading-snug text-muted">
                  {stat.label}
                </p>
              </Reveal>
            ))}
          </div>
        </div>

        {/* Kuva + itsepiirtyvä kaavio + leima (oikea) */}
        <Reveal delay={0.1} className="lg:col-span-5">
          <div className="relative mx-auto max-w-sm">
            <div className="relative aspect-[3/4] overflow-hidden rounded-lg border border-border">
              {/* real photo — swap if needed */}
              <Image
                src="https://images.unsplash.com/photo-1704750660778-db55114fa0fc?q=80&w=1200&auto=format"
                alt="Patinanvihreäksi hapettuneet kupariputket vanhaa kivijalkaa vasten"
                fill
                sizes="(max-width: 1024px) 80vw, 380px"
                className="object-cover"
              />
            </div>

            {/* Sinikopiokortti — putkikaavio piirtyy itse (overlap, bleed) */}
            <div className="blueprint-grid absolute -bottom-8 -left-6 w-48 rounded-lg border border-copper/40 bg-elevated/95 p-4 backdrop-blur lg:-left-12">
              <svg viewBox="0 0 160 90" className="w-full" aria-hidden>
                {/* Putkilinja venttiileineen */}
                <path
                  ref={schematic}
                  d="M10 70 V 40 H 60 V 20 H 110 V 50 H 150"
                  fill="none"
                  stroke="var(--color-copper-light)"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                {/* Venttiili-/liitosmerkit */}
                <circle className="schematic-mark" cx="60" cy="20" r="4" fill="none" stroke="var(--color-brass)" strokeWidth="2" />
                <circle className="schematic-mark" cx="110" cy="50" r="4" fill="none" stroke="var(--color-brass)" strokeWidth="2" />
                <rect className="schematic-mark" x="6" y="66" width="8" height="8" fill="var(--color-brass)" />
              </svg>
              <p className="tech-label mt-1 text-copper-light">
                {t.heritage.sinceLabel} {site.founded}
              </p>
            </div>

            <BrandStamp
              size={92}
              className="absolute -right-4 -top-8 drop-shadow-[0_8px_16px_rgba(0,0,0,0.5)]"
            />
          </div>
        </Reveal>
      </div>
    </Section>
  );
}
