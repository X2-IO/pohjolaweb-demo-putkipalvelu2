import {
  Droplet,
  Flame,
  Waves,
  Wrench,
  Siren,
  ShowerHead,
  type LucideIcon,
} from "lucide-react";
import type { Lang } from "@/i18n/dictionary";

/*
 * PUTKIPALVELUN PALVELUT (DEMO) — suomi + englanti.
 * - title:  palvelun nimi
 * - short:  lyhyt kuvaus etusivun korttiin
 * - long:   pidempi kuvaus palvelut-sivulle
 * - icon:   lucide-react -ikoni
 *
 * Tekstit ovat kaksikielisiä ({ fi, en }) ja valitaan käyttäjän
 * valitseman kielen mukaan (ks. src/i18n/LanguageProvider.tsx).
 */
type Localized = Record<Lang, string>;

export interface Service {
  slug: string;
  title: Localized;
  short: Localized;
  long: Localized;
  icon: LucideIcon;
}

export const services: Service[] = [
  {
    slug: "kayttovesiasennukset",
    icon: Droplet,
    title: {
      fi: "Käyttövesiasennukset",
      en: "Domestic water installations",
    },
    short: {
      fi: "Uudet käyttövesiputket ja vanhan, kuparinvihreäksi käyneen verkoston saneeraus. Tasainen paine joka hanaan — myös ylimmässä kerroksessa.",
      en: "New domestic water lines and renewal of old, green-tinged copper networks. Steady pressure at every tap — even on the top floor.",
    },
    long: {
      fi: "Vedämme käyttövesiputket uudiskohteisiin ja uusimme vuotoiässä olevat verkostot oululaisissa kerros- ja rivitaloissa. Vaihdamme haperot kupariputket nykymateriaaleihin, mittaamme paineen jokaisesta pisteestä ja tasapainotamme verkoston niin, ettei alakerran suihku enää kylmene, kun yläkerrassa avataan hana. Työ tehdään KVV-työnjohdon valvonnassa ja dokumentoidaan kuva kuvalta.",
      en: "We run domestic water lines for new builds and renew leak-age networks in Oulu's apartment and terraced houses. We swap brittle copper for modern materials, measure pressure at every outlet and balance the network so the downstairs shower no longer turns cold when a tap opens upstairs. Work is supervised by KVV site management and documented photo by photo.",
    },
  },
  {
    slug: "lammitysjarjestelmat",
    icon: Flame,
    title: {
      fi: "Lämmitys ja lämmönlähteen vaihto",
      en: "Heating & heat-source upgrades",
    },
    short: {
      fi: "Patterit, lattialämmitys ja lämmönjakokeskukset. Öljykattilasta maalämpöön tai ilma-vesilämpöpumppuun — ja verkosto tasapainoon.",
      en: "Radiators, underfloor heating and distribution centres. From an oil boiler to ground-source or air-to-water — with the network balanced.",
    },
    long: {
      fi: "Suunnittelemme ja asennamme vesikiertoiset lämmitysjärjestelmät: patteriverkostot, lattialämmityksen ja lämmönjakokeskukset. Vaihdamme vanhat öljy- ja sähkökattilat maalämpöön tai ilma-vesilämpöpumppuun ja perussäädämme verkoston, jotta jokainen huone lämpenee tasaisesti eikä energiaa kulu hukkaan. Pohjoisessa lämmitys on iso osa laskua — me leikkaamme sitä, emme pelkkää lupausta.",
      en: "We design and install hydronic heating: radiator networks, underfloor heating and distribution centres. We convert old oil and electric boilers to ground-source or air-to-water heat pumps and re-balance the network so every room warms evenly and no energy goes to waste. Up north, heating is a big part of the bill — we cut that, not just make promises.",
    },
  },
  {
    slug: "viemarointi",
    icon: Waves,
    title: {
      fi: "Viemäröinti ja tukosten avaus",
      en: "Drainage & blockage clearing",
    },
    short: {
      fi: "Uudet viemärit oikeilla kaadoilla, vanhojen korjaus ja tukosten avaus. Kuvaamme linjan ennen kuin kaivamme — emme arvaa.",
      en: "New drains laid to correct falls, repairs to old lines, and blockage clearing. We camera the line before we dig — we don't guess.",
    },
    long: {
      fi: "Asennamme kiinteistön viemärit pohjaviemäreistä kytkentäviemäreihin oikeilla kaadoilla ja tuuletuksella. Avaamme tukokset ja paikannamme toistuvan ongelman viemärikuvauksella, jotta lattiaa ei tarvitse availla arvauksen perusteella. Korjaamme vaurioituneet linjat kestävästi — tavoite on, ettei samaan kohtaan tarvitse palata.",
      en: "We install property drainage from base drains to branch lines with correct falls and ventilation. We clear blockages and pinpoint recurring problems with a camera survey, so no floor gets opened on a hunch. We repair damaged lines to last — the goal is never to come back to the same spot.",
    },
  },
  {
    slug: "putkiremontit",
    icon: Wrench,
    title: {
      fi: "Putkiremontit",
      en: "Pipe renovations",
    },
    short: {
      fi: "Taloyhtiön linjasaneeraus tai omakotitalon uudet putket. Selkeä aikataulu, asukkaat ajan tasalla, jälki siistinä.",
      en: "A housing company's vertical-stack renovation or new pipes for a house. Clear schedule, residents informed, the finish left tidy.",
    },
    long: {
      fi: "Tunnemme 60–70-luvun oululaisen elementtitalon putkineen ulkoa: olemme nähneet samat linjat sekä uusina että ikäisinään. Hoidamme putkiremontin suunnittelusta loppukatselmukseen, uusimme käyttövesi- ja viemäriputket ja pidämme asukkaat kartalla joka viikko. Työnjohto vastaa luvista, tarkastuksista ja dokumentaatiosta — sinun ei tarvitse opetella urakkasanastoa.",
      en: "We know the 1960s–70s Oulu concrete block and its pipework by heart: we've seen the same stacks both new and worn out. We run the renovation from planning to final inspection, renew water and drainage pipes and keep residents in the loop every week. Site management handles permits, inspections and documentation — you don't have to learn the jargon.",
    },
  },
  {
    slug: "vuotokorjaukset-paivystys",
    icon: Siren,
    title: {
      fi: "Vuotokorjaukset ja päivystys",
      en: "Leak repairs & emergency call-out",
    },
    short: {
      fi: "Vesivahinko ei katso kelloa, emmekä mekään. Paikannamme vuodon, katkaisemme veden ja pysäytämme vahingon — myös pakkasyönä.",
      en: "Water damage doesn't watch the clock, and neither do we. We find the leak, shut the water and stop the damage — even on a freezing night.",
    },
    long: {
      fi: "Päivystämme Oulun seudulla ympäri vuorokauden, ja eniten puhelin soi silloin kun pakkasta on kolmekymmentä astetta. Paikannamme vuodon, suljemme veden ja teemme korjauksen niin, että se kestää. Autamme myös vahinkokartoituksessa ja paperitöissä vakuutusyhtiön kanssa — sinun ei tarvitse selvitellä niitä märkien lattioiden keskellä.",
      en: "We're on call across the Oulu region around the clock, and the phone rings most when it's thirty below. We locate the leak, shut off the water and make a repair that holds. We also help with damage assessment and the insurance paperwork — so you're not sorting that out standing on wet floors.",
    },
  },
  {
    slug: "vesikalusteiden-asennus",
    icon: ShowerHead,
    title: {
      fi: "Vesikalusteiden asennus",
      en: "Fixture installations",
    },
    short: {
      fi: "Altaat, hanat, wc-istuimet ja suihkut paikalleen tiiviisti. Pienikin liitos tehdään kerralla oikein — ei tippuvaa hanaa puolen vuoden päästä.",
      en: "Basins, taps, toilets and showers fitted watertight. Even the small joint is done right the first time — no dripping tap six months on.",
    },
    long: {
      fi: "Asennamme ja vaihdamme vesikalusteet: pesualtaat, keittiö- ja kylpyhuonehanat, wc-istuimet sekä suihku- ja ammekalusteet. Varmistamme tiiviit liitokset, oikeat virtaamat ja siistin silikonisauman. Teemme myös pienet keikat — sillä juuri se vuotava liitos kasvaa hoitamattomana isoksi vahingoksi.",
      en: "We install and replace water fixtures: washbasins, kitchen and bathroom taps, toilets, and shower and bath fittings. We ensure tight joints, correct flow rates and a clean silicone seal. We take on the small jobs too — because it's exactly that weeping joint that grows into big damage if left alone.",
    },
  },
];
