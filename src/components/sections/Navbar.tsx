"use client";

import { useState } from "react";
import Link from "next/link";
import { Menu, X } from "lucide-react";
import { site } from "@/data/site";
import { useLang } from "@/i18n/LanguageProvider";
import Button from "@/components/ui/Button";
import LangToggle from "@/components/ui/LangToggle";

/*
 * Sticky-navigaatio. Ohut kuparinen ylähairline (koneistettu tuntu),
 * mustepohja läpikuultavana. Tekstilogo (yrityksen nimi) + mono "est."
 * Linkkien tekstit ja CTA tulevat sanakirjasta (FI/EN).
 */
export default function Navbar() {
  const [open, setOpen] = useState(false);
  const { t } = useLang();

  return (
    <header className="sticky top-0 z-50 border-b border-border bg-bg/85 backdrop-blur">
      {/* Kuparinen hairline yläreunassa */}
      <div className="h-[2px] w-full bg-copper-sheen" aria-hidden />

      <nav className="mx-auto flex h-16 max-w-content items-center justify-between px-5 sm:px-6 lg:px-8">
        {/* Tekstilogo: nimi slabilla + pieni mono-leima */}
        <Link href="/" className="group flex items-baseline gap-2">
          <span className="font-display text-xl font-bold tracking-tight text-text">
            {site.companyName}
          </span>
          <span className="tech-label hidden text-copper-light sm:inline">
            est. {site.founded}
          </span>
        </Link>

        {/* Työpöytävalikko */}
        <div className="hidden items-center gap-8 md:flex">
          {t.nav.links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-muted transition-colors hover:text-text"
            >
              {link.label}
            </Link>
          ))}
          <LangToggle />
          <Button href="/yhteystiedot" className="px-4 py-2 text-sm">
            {t.nav.cta}
          </Button>
        </div>

        {/* Mobiilin oikea reuna: kielinappi + valikon avaus */}
        <div className="flex items-center gap-3 md:hidden">
          <LangToggle />
          <button
            type="button"
            aria-label={open ? "Sulje valikko" : "Avaa valikko"}
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
            className="text-text"
          >
            {open ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </nav>

      {/* Mobiilivalikko */}
      {open && (
        <div className="border-t border-border bg-bg md:hidden">
          <div className="flex flex-col gap-1 px-5 py-4 sm:px-6">
            {t.nav.links.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className="rounded-md px-2 py-3 text-base font-medium text-muted transition-colors hover:bg-surface hover:text-text"
              >
                {link.label}
              </Link>
            ))}
            <Button href="/yhteystiedot" className="mt-2 w-full">
              {t.nav.cta}
            </Button>
          </div>
        </div>
      )}
    </header>
  );
}
