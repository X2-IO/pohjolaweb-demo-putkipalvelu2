"use client";

import Link from "next/link";
import { site } from "@/data/site";
import { useLang } from "@/i18n/LanguageProvider";
import BrandStamp from "@/components/ui/BrandStamp";

/*
 * Footer: brändileima, tagline, y-tunnus, linkit ja yhteystiedot.
 * Sinikopioruudukko taustalla. Perustiedot src/data/site.ts:stä (DEMO),
 * tekstit sanakirjasta. Leima rikkoo ruudukon (asymmetria).
 */
export default function Footer() {
  const { t } = useLang();
  // DEMO: kiinteä vuosi (voidaan korvata dynaamisella tarvittaessa)
  const year = 2026;

  return (
    <footer className="relative overflow-hidden border-t border-border bg-surface">
      <div className="blueprint-grid pointer-events-none absolute inset-0 opacity-40" aria-hidden />

      <div className="relative mx-auto max-w-content px-5 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-[1.4fr_1fr_1fr]">
          {/* Yritystiedot + leima (asymmetrinen: leima työntyy ylös) */}
          <div className="relative">
            <BrandStamp
              size={92}
              className="absolute -top-4 right-0 opacity-80 lg:right-8"
            />
            <p className="font-display text-2xl font-bold text-text">
              {site.companyName}
            </p>
            <p className="mt-2 max-w-xs text-sm leading-relaxed text-muted">
              {t.footer.tagline}
            </p>
            {/* DEMO: Y-tunnus (paikkamerkki) */}
            <p className="tech-label mt-5 text-muted">
              {t.footer.businessId} {site.businessId}
            </p>
          </div>

          {/* Linkit */}
          <nav className="flex flex-col gap-3">
            <p className="tech-label text-copper-light">{t.footer.pages}</p>
            {t.nav.links.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-sm text-muted transition-colors hover:text-text"
              >
                {link.label}
              </Link>
            ))}
          </nav>

          {/* Yhteystiedot */}
          <div className="flex flex-col gap-3">
            <p className="tech-label text-copper-light">{t.footer.contact}</p>
            {/* DEMO: puhelin ja sähköposti (ei oikeita) */}
            <a
              href={`tel:${site.phone.replace(/\s/g, "")}`}
              className="text-sm text-muted transition-colors hover:text-text"
            >
              {site.phone}
            </a>
            <a
              href={`mailto:${site.email}`}
              className="text-sm text-muted transition-colors hover:text-text"
            >
              {site.email}
            </a>
            <span className="text-sm text-muted">{t.contact.areaValue}</span>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-1 border-t border-border pt-6 text-sm text-muted sm:flex-row sm:items-center sm:justify-between">
          <span>
            © {year} {site.companyName}. {t.footer.rights}
          </span>
          <span className="tech-label text-muted/70">
            {site.city} · est. {site.founded}
          </span>
        </div>
      </div>
    </footer>
  );
}
