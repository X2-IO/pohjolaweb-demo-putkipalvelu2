"use client";

import { Phone, Mail, MapPin } from "lucide-react";
import Section from "@/components/ui/Section";
import SectionHeading from "@/components/ui/SectionHeading";
import Reveal from "@/components/motion/Reveal";
import ContactForm from "@/components/sections/ContactForm";
import BrandStamp from "@/components/ui/BrandStamp";
import { site } from "@/data/site";
import { useLang } from "@/i18n/LanguageProvider";

/*
 * Yhteystiedot-sivun sisältö (client): yhteystiedot vasemmalla,
 * lomake oikealla. Tekstit FI/EN sanakirjasta, perustiedot site.ts:stä.
 * Lomake on vain käyttöliittymä (ei taustajärjestelmää).
 */
export default function ContactPage() {
  const { t } = useLang();

  return (
    <Section className="relative bg-bg">
      <div
        className="blueprint-grid-lg pointer-events-none absolute inset-0 opacity-50"
        aria-hidden
      />
      <div className="relative">
        <SectionHeading
          eyebrow={t.contact.eyebrow}
          title={t.contact.title}
          subtitle={t.contact.subtitle}
        />

        <div className="mt-12 grid gap-10 lg:grid-cols-2">
          {/* Yhteystietolista — DEMO-tiedot (src/data/site.ts) */}
          <Reveal className="space-y-5">
            <a
              href={`tel:${site.phone.replace(/\s/g, "")}`}
              className="flex items-start gap-4 rounded-lg border border-border bg-surface p-5 transition-colors hover:border-copper"
            >
              <span className="flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-md bg-copper-soft text-copper-light">
                <Phone size={20} aria-hidden />
              </span>
              <span>
                <span className="tech-label block text-muted">
                  {t.contact.phoneLabel}
                </span>
                <span className="font-medium text-text">{site.phone}</span>
              </span>
            </a>

            <a
              href={`mailto:${site.email}`}
              className="flex items-start gap-4 rounded-lg border border-border bg-surface p-5 transition-colors hover:border-copper"
            >
              <span className="flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-md bg-copper-soft text-copper-light">
                <Mail size={20} aria-hidden />
              </span>
              <span>
                <span className="tech-label block text-muted">
                  {t.contact.emailLabel}
                </span>
                <span className="font-medium text-text">{site.email}</span>
              </span>
            </a>

            <div className="flex items-start gap-4 rounded-lg border border-border bg-surface p-5">
              <span className="flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-md bg-copper-soft text-copper-light">
                <MapPin size={20} aria-hidden />
              </span>
              <span>
                <span className="tech-label block text-muted">
                  {t.contact.areaLabel}
                </span>
                <span className="font-medium text-text">
                  {t.contact.areaValue}
                </span>
              </span>
            </div>

            {/* Brändileima — luottamuksen merkki */}
            <div className="flex items-center gap-4 pt-2">
              <BrandStamp size={88} />
              <p className="max-w-[14rem] text-sm leading-relaxed text-muted">
                {t.footer.tagline}
              </p>
            </div>
          </Reveal>

          {/* Lomake */}
          <Reveal delay={0.1}>
            <ContactForm />
          </Reveal>
        </div>
      </div>
    </Section>
  );
}
