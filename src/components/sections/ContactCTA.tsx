"use client";

import { Phone, Mail } from "lucide-react";
import Link from "next/link";
import Reveal from "@/components/motion/Reveal";
import { site } from "@/data/site";
import { useLang } from "@/i18n/LanguageProvider";

/*
 * Täysleveä yhteydenotto-CTA. Tumma musteband, halftone-sävy ja
 * iso jakoavain joka VUOTAA ULOS oikeasta reunasta (tarkoituksellinen
 * grid-break / asymmetria). Tekstit sanakirjasta; puhelin ja
 * sähköposti src/data/site.ts:stä (DEMO).
 */
export default function ContactCTA() {
  const { t } = useLang();

  return (
    <section className="relative overflow-hidden bg-elevated text-text">
      <div className="halftone pointer-events-none absolute inset-0 opacity-[0.06]" aria-hidden />

      {/* Iso jakoavain — bleed off the right edge */}
      <svg
        className="pointer-events-none absolute -right-24 top-1/2 hidden h-[140%] -translate-y-1/2 rotate-[18deg] text-copper/20 md:block"
        viewBox="0 0 120 400"
        fill="none"
        aria-hidden
      >
        <path
          d="M60 0v260"
          stroke="currentColor"
          strokeWidth="20"
          strokeLinecap="round"
        />
        <path
          d="M60 300m-34 0a34 34 0 1034 34 34 34 0 00-34-34"
          stroke="currentColor"
          strokeWidth="16"
        />
        <path
          d="M40 14a26 26 0 0140 0l-14 10v18h-12V24z"
          stroke="currentColor"
          strokeWidth="12"
        />
      </svg>

      <div className="relative mx-auto max-w-content px-5 py-20 sm:px-6 sm:py-24 lg:px-8">
        <Reveal className="max-w-2xl">
          <p className="tech-label mb-4 flex items-center gap-3 text-copper-light">
            <span className="h-px w-8 bg-copper" aria-hidden />
            {site.city} · 24/7
          </p>
          <h2 className="font-display text-4xl font-bold leading-[1.05] sm:text-5xl">
            {t.contactCta.title}
          </h2>
          <p className="mt-5 max-w-xl text-lg text-muted">
            {t.contactCta.subtitle}
          </p>

          <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:gap-8">
            {/* DEMO: puhelinnumero — src/data/site.ts (ei oikea numero) */}
            <a
              href={`tel:${site.phone.replace(/\s/g, "")}`}
              className="inline-flex items-center gap-2 font-display text-xl font-semibold text-text transition-colors hover:text-copper-light"
            >
              <Phone size={20} className="text-copper-light" aria-hidden />
              {site.phone}
            </a>
            {/* DEMO: sähköposti — src/data/site.ts (placeholder) */}
            <a
              href={`mailto:${site.email}`}
              className="inline-flex items-center gap-2 text-lg font-medium text-muted transition-colors hover:text-text"
            >
              <Mail size={20} className="text-copper-light" aria-hidden />
              {site.email}
            </a>
          </div>

          <div className="mt-10">
            <Link
              href="/yhteystiedot"
              className="inline-flex items-center justify-center rounded-md bg-copper-sheen px-6 py-3 text-base font-semibold tracking-wide text-ink transition-transform hover:scale-[1.03]"
            >
              {t.contactCta.button}
            </Link>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
