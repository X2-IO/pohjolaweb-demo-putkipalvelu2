"use client";

import { useState, type FormEvent } from "react";
import { Send, CheckCircle2 } from "lucide-react";
import Button from "@/components/ui/Button";
import { useLang } from "@/i18n/LanguageProvider";

/*
 * Yhteydenottolomake — VAIN KÄYTTÖLIITTYMÄ, ei taustajärjestelmää.
 * Lähetys näyttää onnistumisviestin, mutta tietoja EI lähetetä
 * mihinkään osoitteeseen (demo).
 *
 * KYTKENTÄ OIKEAAN VASTAANOTTAJAAN:
 *   Lisää oikea lähetyslogiikka handleSubmit-funktioon (esim. POST
 *   omaan API-reittiin /app/api/contact/route.ts tai lomakepalveluun).
 *   Aseta vastaanottajan sähköposti/endpoint vasta tässä vaiheessa.
 *   Tällä hetkellä vastaanottajaa EI ole määritelty tarkoituksella.
 */
export default function ContactForm() {
  const [sent, setSent] = useState(false);
  const { t } = useLang();

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    // DEMO: ei lähetystä. Lisää oikea lähetys + vastaanottaja tähän.
    // esim: await fetch("/api/contact", { method: "POST", body: ... })
    setSent(true);
  }

  const fieldClass =
    "w-full rounded-md border border-border bg-surface px-4 py-3 text-text placeholder:text-muted/60 transition-colors focus:border-copper focus-visible:outline-none";
  const labelClass = "tech-label mb-2 block text-muted";

  if (sent) {
    return (
      <div className="flex flex-col items-center rounded-lg border border-copper/40 bg-paper p-8 text-center text-ink">
        <CheckCircle2 className="text-copper" size={40} aria-hidden />
        <h3 className="mt-4 font-display text-xl font-semibold">
          {t.form.sentTitle}
        </h3>
        <p className="mt-2 text-ink/70">{t.form.sentText}</p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5" noValidate>
      <div>
        <label htmlFor="nimi" className={labelClass}>
          {t.form.name}
        </label>
        <input
          id="nimi"
          name="nimi"
          type="text"
          required
          autoComplete="name"
          placeholder={t.form.namePlaceholder}
          className={fieldClass}
        />
      </div>

      <div>
        <label htmlFor="puhelin" className={labelClass}>
          {t.form.phone}
        </label>
        <input
          id="puhelin"
          name="puhelin"
          type="tel"
          autoComplete="tel"
          placeholder={t.form.phonePlaceholder}
          className={fieldClass}
        />
      </div>

      <div>
        <label htmlFor="sahkoposti" className={labelClass}>
          {t.form.email}
        </label>
        <input
          id="sahkoposti"
          name="sahkoposti"
          type="email"
          required
          autoComplete="email"
          placeholder={t.form.emailPlaceholder}
          className={fieldClass}
        />
      </div>

      <div>
        <label htmlFor="viesti" className={labelClass}>
          {t.form.message}
        </label>
        <textarea
          id="viesti"
          name="viesti"
          required
          rows={5}
          placeholder={t.form.messagePlaceholder}
          className={`${fieldClass} resize-y`}
        />
      </div>

      <Button type="submit" className="w-full sm:w-auto">
        <Send size={18} aria-hidden />
        {t.form.submit}
      </Button>
    </form>
  );
}
