"use client";

import { useRef } from "react";
import Image from "next/image";
import { gsap, useGSAP } from "@/lib/gsap";
import { useLang } from "@/i18n/LanguageProvider";

/*
 * Täysleveä työpajaband: kuva liikkuu hitaammin kuin sivu (parallax,
 * transform yPercent + ScrollTrigger scrub) sinikopio-overlayn alla.
 * Tekstit FI/EN. matchMedia + prefers-reduced-motion (kuva paikallaan).
 */
export default function ParallaxBand() {
  const { t } = useLang();
  const root = useRef<HTMLDivElement>(null);
  const img = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.fromTo(
          img.current,
          { yPercent: -12 },
          {
            yPercent: 12,
            ease: "none",
            scrollTrigger: {
              trigger: root.current,
              start: "top bottom",
              end: "bottom top",
              scrub: true,
            },
          },
        );
      });
    },
    { scope: root },
  );

  return (
    <section
      ref={root}
      className="relative flex h-[60vh] min-h-[360px] items-center overflow-hidden"
    >
      {/* Kuva ylimitoitettu, jotta parallaxille jää varaa */}
      <div ref={img} className="absolute inset-x-0 -inset-y-[18%]">
        {/* real photo — swap if needed */}
        <Image
          src="https://images.unsplash.com/photo-1530124566582-a618bc2615dc?q=80&w=1900&auto=format"
          alt="Putkimestarin verstaan työkalut riveissä telineessä"
          fill
          sizes="100vw"
          className="object-cover"
        />
      </div>

      {/* Tummennus + sinikopioruudukko luettavuuteen */}
      <div className="absolute inset-0 bg-bg/72" aria-hidden />
      <div className="blueprint-grid pointer-events-none absolute inset-0 opacity-30" aria-hidden />

      <div className="relative mx-auto w-full max-w-content px-5 sm:px-6 lg:px-8">
        <p className="tech-label mb-4 text-copper-light">{t.band.kicker}</p>
        <p className="max-w-3xl font-display text-3xl font-bold leading-tight text-text sm:text-4xl lg:text-5xl">
          {t.band.title}
        </p>
      </div>
    </section>
  );
}
