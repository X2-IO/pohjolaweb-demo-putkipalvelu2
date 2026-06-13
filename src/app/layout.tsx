import type { Metadata } from "next";
import { Inter, Zilla_Slab, Space_Mono } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/sections/Navbar";
import Footer from "@/components/sections/Footer";
import { LanguageProvider } from "@/i18n/LanguageProvider";
import LenisProvider from "@/components/motion/LenisProvider";

/*
 * TYPOGRAFIA — kolme leikkausta antavat sivulle "ihmisen valitseman"
 * luonteen (ei yhtä neutraalia fonttia):
 *  - Zilla Slab → näytön otsikot (teollinen slab, 1950-luvun henki)
 *  - Inter      → selkeä, luettava leipäteksti
 *  - Space Mono → tekniset merkinnät, leiman teksti, mitat
 * Kukin sidotaan CSS-muuttujaan (ks. globals.css + tailwind.config.ts).
 */
const sans = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

const display = Zilla_Slab({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-display",
  display: "swap",
});

const mono = Space_Mono({
  subsets: ["latin"],
  weight: ["400", "700"],
  variable: "--font-mono",
  display: "swap",
});

export const metadata: Metadata = {
  // DEMO (SEO): putkialan meta-tiedot. Oletuskieli suomi.
  title:
    "Oulun Putkimestarit — Putkityöt ammattitaidolla Oulun seudulla vuodesta 1979",
  description:
    "LVI- ja putkialan ammattilainen Oulun seudulla vuodesta 1979: käyttövesi, lämmitys, viemäröinti, putkiremontit ja päivystys. Sertifioidut asentajat ja KVV-työnjohto. Pyydä maksuton tarjous.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="fi"
      className={`${sans.variable} ${display.variable} ${mono.variable}`}
    >
      <body>
        {/* Rae-overlay koko sivulle — tappaa litteän gradientti-ilmeen */}
        <div className="grain-overlay" aria-hidden />

        {/* LanguageProvider tarjoaa FI/EN-kielenvaihdon; LenisProvider
            pehmeän vierityksen synkassa GSAP:n kanssa. */}
        <LanguageProvider>
          <LenisProvider>
            <Navbar />
            <main>{children}</main>
            <Footer />
          </LenisProvider>
        </LanguageProvider>
      </body>
    </html>
  );
}
