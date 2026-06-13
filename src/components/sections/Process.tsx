"use client";

import { useRef } from "react";
import Section from "@/components/ui/Section";
import SectionHeading from "@/components/ui/SectionHeading";
import Reveal from "@/components/motion/Reveal";
import { gsap, useGSAP } from "@/lib/gsap";
import { useLang } from "@/i18n/LanguageProvider";

/*
 * Prosessi-osio: 4 numeroitua vaihetta. Taustalla SINIKOPIOVIIVA,
 * joka PIIRTYY ITSE (stroke-dashoffset) kun osio tulee näkyviin,
 * ja liitosnystyrät ilmestyvät porrastetusti. Tekstit FI/EN.
 */
export default function Process() {
  const { t } = useLang();
  const root = useRef<HTMLDivElement>(null);
  const line = useRef<SVGPathElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      const path = line.current;
      if (!path) return;
      const len = path.getTotalLength();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.set(path, { strokeDasharray: len, strokeDashoffset: len });
        gsap
          .timeline({
            scrollTrigger: { trigger: root.current, start: "top 72%", once: true },
          })
          .to(path, { strokeDashoffset: 0, duration: 1.6, ease: "power2.inOut" })
          .from(
            ".joint",
            { scale: 0, transformOrigin: "center", duration: 0.4, stagger: 0.3, ease: "back.out(2)" },
            0.3,
          );
      });

      mm.add("(prefers-reduced-motion: reduce)", () => {
        gsap.set(path, { strokeDashoffset: 0 });
      });
    },
    { scope: root },
  );

  return (
    <Section className="bg-bg">
      <SectionHeading
        eyebrow={t.process.eyebrow}
        title={t.process.title}
        subtitle={t.process.subtitle}
      />

      <div ref={root} className="relative mt-14">
        {/* Itsepiirtyvä sinikopioviiva (vain lg+, koristeellinen) */}
        <svg
          className="pointer-events-none absolute left-0 top-7 hidden h-10 w-full lg:block"
          viewBox="0 0 1000 40"
          preserveAspectRatio="none"
          aria-hidden
        >
          <path
            ref={line}
            d="M40 20 H 960"
            fill="none"
            stroke="var(--color-copper)"
            strokeWidth="2"
            strokeLinecap="round"
            opacity="0.7"
          />
          {[125, 375, 625, 875].map((cx) => (
            <circle
              key={cx}
              className="joint"
              cx={cx}
              cy="20"
              r="6"
              fill="var(--color-bg)"
              stroke="var(--color-copper)"
              strokeWidth="2"
            />
          ))}
        </svg>

        <ol className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {t.process.steps.map((step, i) => (
            <Reveal key={step.title} delay={i * 0.1} as="li">
              <div className="flex h-full flex-col rounded-lg border border-border bg-surface p-6">
                <span
                  className="inline-flex h-12 w-12 items-center justify-center rounded-full border-2 border-copper bg-bg font-display text-lg font-bold text-copper-light"
                  aria-hidden
                >
                  {i + 1}
                </span>
                <h3 className="mt-5 font-display text-lg font-semibold text-text">
                  {step.title}
                </h3>
                <p className="mt-2 leading-relaxed text-muted">
                  {step.description}
                </p>
              </div>
            </Reveal>
          ))}
        </ol>
      </div>
    </Section>
  );
}
