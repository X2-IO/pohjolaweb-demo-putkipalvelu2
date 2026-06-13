"use client";

import { useRef } from "react";
import Image from "next/image";
import { ArrowDown } from "lucide-react";
import { gsap, SplitText, useGSAP } from "@/lib/gsap";
import Button from "@/components/ui/Button";
import BrandStamp from "@/components/ui/BrandStamp";
import { useLang } from "@/i18n/LanguageProvider";

/*
 * ============================================================
 *  HERO — VEDEN NOUSU + SPLITTEXT-OTSIKKO
 * ============================================================
 *  Otsikko kasataan SplitTextillä (merkit nousevat paikalleen).
 *  Oikealla painelasin/putken sisään NOUSEE VESI: vesiryhmää
 *  liu'utetaan (translateY) — täyttyy latauksessa pohjatasolle
 *  ja jatkaa nousua vieritettäessä (ScrollTrigger scrub). Pinta
 *  aaltoilee ja kuplat nousevat. Vain transform/opacity.
 *
 *  Kaikki liike on gsap.matchMediassa ja kunnioittaa
 *  prefers-reduced-motionia (vesi jää staattiselle tasolle).
 */
export default function Hero() {
  const { t } = useLang();
  const root = useRef<HTMLElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const waterRef = useRef<SVGGElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        // --- Otsikko: merkit nousevat maskin takaa paikalleen ---
        const split = SplitText.create(titleRef.current, {
          type: "words,chars",
          mask: "words",
          aria: "auto",
        });
        const tl = gsap.timeline();
        tl.from(split.chars, {
          yPercent: 120,
          duration: 0.6,
          ease: "back.out(1.5)",
          stagger: 0.02,
          delay: 0.15,
        });
        // Kicker, leipä ja napit jämäkästi perään
        tl.from(
          ".hero-rise",
          {
            y: 22,
            opacity: 0,
            duration: 0.6,
            ease: "power3.out",
            stagger: 0.12,
          },
          "-=0.3",
        );

        // --- Vesi: perustaso näkyy heti, vieritys nostaa lähes täyteen ---
        // Yksi tween hallitsee vesitasoa (ei törmäyksiä). Pohjalla ~15 %
        // vettä, joka NOUSEE vieritettäessä (ScrollTrigger scrub).
        const water = waterRef.current;
        gsap.fromTo(
          water,
          { y: 200 }, // perustaso (~15 %)
          {
            y: 20, // lähes täysi
            ease: "none",
            scrollTrigger: {
              trigger: root.current,
              start: "top top",
              end: "bottom top",
              scrub: 0.6,
            },
          },
        );

        // Pinnan aaltoilu (vaakaliuku) ja kuplat
        gsap.to(".water-wave", {
          x: -24,
          duration: 3.2,
          ease: "sine.inOut",
          repeat: -1,
          yoyo: true,
        });
        gsap.to(".bubble", {
          y: -150,
          opacity: 0,
          duration: 2.6,
          ease: "power1.in",
          repeat: -1,
          stagger: { each: 0.6, from: "random" },
        });

        // Scroll-vihjeen kevyt pomppu
        gsap.to(".scroll-hint", {
          y: 6,
          duration: 1,
          ease: "sine.inOut",
          repeat: -1,
          yoyo: true,
        });

        return () => split.revert();
      });

      mm.add("(prefers-reduced-motion: reduce)", () => {
        gsap.set(waterRef.current, { y: 70 }); // ~65 % täynnä, staattinen
      });
    },
    { scope: root },
  );

  return (
    <section ref={root} className="relative overflow-hidden bg-bg">
      {/* Sinikopioruudukko taustalle */}
      <div
        className="blueprint-grid-lg pointer-events-none absolute inset-0 opacity-[0.5]"
        aria-hidden
      />
      {/* Pehmeä kuparihehku ylävasemmalle (ei litteä gradientti, matala) */}
      <div
        className="pointer-events-none absolute -left-40 -top-40 h-96 w-96 rounded-full bg-copper/10 blur-3xl"
        aria-hidden
      />

      <div className="relative mx-auto grid max-w-content items-center gap-12 px-5 py-16 sm:px-6 sm:py-20 lg:grid-cols-12 lg:gap-8 lg:px-8 lg:py-28">
        {/* Teksti — asymmetrinen, vie 7/12 */}
        <div className="lg:col-span-7">
          <p className="hero-rise tech-label mb-5 flex items-center gap-3 text-copper-light">
            <span className="h-px w-10 bg-copper" aria-hidden />
            {t.hero.kicker}
          </p>

          <h1
            ref={titleRef}
            className="font-display text-5xl font-bold leading-[0.98] text-text sm:text-6xl lg:text-7xl"
          >
            {t.hero.title}
          </h1>

          <p className="hero-rise mt-6 max-w-xl text-lg leading-relaxed text-muted">
            {t.hero.subtitle}
          </p>

          <div className="hero-rise mt-9 flex flex-col gap-3 sm:flex-row">
            <Button href="/yhteystiedot">{t.hero.ctaPrimary}</Button>
            <Button href="/palvelut" variant="secondary">
              {t.hero.ctaSecondary}
            </Button>
          </div>

          <p className="hero-rise tech-label mt-8 text-muted">{t.hero.est}</p>
        </div>

        {/* Visuaali — kuparikuva + vesilasi + leima (overlap = grid-break) */}
        <div className="relative lg:col-span-5">
          <div className="relative mx-auto aspect-[4/5] w-full max-w-sm overflow-hidden rounded-lg border border-border">
            {/* real photo — swap if needed */}
            <Image
              src="https://images.unsplash.com/photo-1584774354932-62ceb99e6053?q=80&w=1400&auto=format"
              alt={t.hero.imageAlt}
              fill
              priority
              sizes="(max-width: 1024px) 90vw, 420px"
              className="object-cover"
            />
            <div
              className="absolute inset-0 bg-gradient-to-t from-bg/70 via-transparent to-transparent"
              aria-hidden
            />
          </div>

          {/* Vesilasi/painelasi — vuotaa kuvan vasemman reunan yli */}
          <svg
            viewBox="0 0 180 300"
            className="absolute -bottom-6 -left-6 h-64 w-auto drop-shadow-[0_20px_30px_rgba(0,0,0,0.5)] sm:h-72 lg:-left-12"
            role="img"
            aria-label={
              t.hero.imageAlt /* koristeellinen mittari; sama konteksti */
            }
          >
            <defs>
              <linearGradient id="hero-water" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#5f938f" />
                <stop offset="100%" stopColor="#2a4a48" />
              </linearGradient>
              <clipPath id="hero-vessel-inner">
                <rect x="54" y="34" width="72" height="232" rx="34" />
              </clipPath>
            </defs>

            {/* Lasin runko */}
            <rect
              x="50"
              y="30"
              width="80"
              height="240"
              rx="38"
              fill="var(--color-surface)"
              stroke="var(--color-copper)"
              strokeWidth="4"
            />

            {/* Vesi (leikattu lasin sisään) */}
            <g clipPath="url(#hero-vessel-inner)">
              <g ref={waterRef}>
                <rect x="30" y="44" width="120" height="240" fill="url(#hero-water)" />
                {/* Aaltoileva pinta */}
                <path
                  className="water-wave"
                  d="M10 50 q 20 -10 40 0 t 40 0 t 40 0 t 40 0 t 40 0 V 90 H 10 Z"
                  fill="url(#hero-water)"
                />
                {/* Kuplat */}
                <circle className="bubble" cx="74" cy="250" r="3" fill="#bfe0dc" opacity="0.7" />
                <circle className="bubble" cx="96" cy="258" r="2.2" fill="#bfe0dc" opacity="0.6" />
                <circle className="bubble" cx="110" cy="250" r="2.8" fill="#bfe0dc" opacity="0.6" />
                <circle className="bubble" cx="86" cy="262" r="1.8" fill="#bfe0dc" opacity="0.5" />
              </g>
            </g>

            {/* Ylä- ja alalaipat + niitit */}
            <rect x="44" y="24" width="92" height="14" rx="5" fill="var(--color-copper)" />
            <rect x="44" y="262" width="92" height="14" rx="5" fill="var(--color-copper)" />
            <g fill="var(--color-ink)" opacity="0.5">
              <circle cx="56" cy="31" r="2" />
              <circle cx="90" cy="31" r="2" />
              <circle cx="124" cy="31" r="2" />
            </g>

            {/* Mitta-asteikko sivussa */}
            <g stroke="var(--color-copper)" strokeWidth="2" opacity="0.65">
              <line x1="130" y1="70" x2="138" y2="70" />
              <line x1="130" y1="110" x2="138" y2="110" />
              <line x1="130" y1="150" x2="138" y2="150" />
              <line x1="130" y1="190" x2="138" y2="190" />
              <line x1="130" y1="230" x2="138" y2="230" />
            </g>
          </svg>

          {/* Brändileima — overlap top-right */}
          <BrandStamp
            size={104}
            className="absolute -right-3 -top-8 drop-shadow-[0_8px_16px_rgba(0,0,0,0.5)] sm:-right-6"
          />
        </div>
      </div>

      {/* Scroll-vihje */}
      <div className="relative mx-auto -mt-4 flex max-w-content items-center gap-2 px-5 pb-10 sm:px-6 lg:px-8">
        <span className="scroll-hint inline-flex text-copper-light">
          <ArrowDown size={18} aria-hidden />
        </span>
        <span className="tech-label text-muted">{t.hero.scrollHint}</span>
      </div>
    </section>
  );
}
