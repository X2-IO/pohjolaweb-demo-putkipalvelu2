/*
 * ============================================================
 *  SANAKIRJA (FI/EN) — KAIKKI UI-TEKSTIT YHDESSÄ PAIKASSA
 * ============================================================
 *  Lisää/muokkaa tekstejä molemmille kielille. `fi` on
 *  oletuskieli ja määrää rakenteen; `en` tarkistetaan sitä
 *  vasten (TypeScript valvoo `Dict`-tyypin kautta).
 *
 *  ÄÄNI: oululainen putkimestari, perustettu 1979 (perustaja
 *  Reino Mäkelä). Konkreettista, paikallista, ei "tarjoamme
 *  laadukasta palvelua" -täytettä. Palvelutekstit ovat omassa
 *  tiedostossaan: src/data/services.ts.
 */

export type Lang = "fi" | "en";

const fi = {
  nav: {
    links: [
      { label: "Palvelut", href: "/palvelut" },
      { label: "Tarinamme", href: "/#meista" },
      { label: "Yhteystiedot", href: "/yhteystiedot" },
    ],
    cta: "Pyydä tarjous",
    langLabel: "Vaihda kieli englanniksi",
  },
  hero: {
    kicker: "Oulu · LVI & putkityöt · est. 1979",
    title: "Pidämme veden siellä, minne se kuuluu.",
    subtitle:
      "Kahden sukupolven putkimestarit Oulusta. Käyttövesi, lämmitys, viemärit ja putkiremontit — tehtynä niin, että ne kestävät pohjoisen talven ja seuraavankin.",
    ctaPrimary: "Pyydä maksuton tarjous",
    ctaSecondary: "Katso palvelut",
    est: "Perustettu Tuirassa 1979",
    scrollHint: "Vieritä — anna paineen nousta",
    imageAlt:
      "Kuparisia käyttövesiputkia ja messinkiosia putkimestarin työpöydällä",
  },
  services: {
    eyebrow: "Mitä teemme",
    title: "Putkesta hanaan, kellarista vesikatolle",
    subtitle:
      "Koko talotekniikan kirjo saman porukan käsissä — siksi vastuu ei katoa urakoitsijoiden väliin.",
  },
  servicesPage: {
    eyebrow: "Palvelut",
    title: "Mitä saat, kun soitat meille",
    subtitle:
      "Pohjaviemäristä ylimmän kerroksen hanaan. Tutustu alta tarkemmin — ja jos et löydä tarvettasi, kysy: harvoin on putkityö, jota emme olisi ennen tehneet.",
    ctaTitle: "Etkö löytänyt etsimääsi?",
    ctaText:
      "Kerro lyhyesti, mikä vuotaa, tukkii tai pitäisi uusia. Katsomme yhdessä, mitä kannattaa tehdä — ja annamme maksuttoman tarjouksen.",
    ctaButton: "Pyydä tarjous",
  },
  heritage: {
    eyebrow: "Tarinamme",
    title: "Yksi pakettiauto, yksi kierteityskone, 1979.",
    lead: "Reino Mäkelä perusti Oulun Putkimestarit Tuiran korttelissa, kun kaupungin betonilähiöt olivat vasta tuoreita ja niiden putket vielä uusia.",
    paragraphs: [
      "Olemme nähneet Kaukovainion ja Höyhtyän elementtitalot kahdesti: ensin kun niihin vedettiin putket, nyt kun ne uusitaan. Oululainen rakennuskanta on meille tuttua kuin omat taskut — tiedämme, mitä seinän takaa löytyy ennen kuin avaamme sen.",
      "Päivystämme silloinkin, kun Oulujoki on jäässä ja pakkasta kolmekymmentä astetta — koska juuri silloin puhelin soi useimmin. Vuoto ei katso kelloa, emmekä mekään.",
    ],
    quote:
      "Putki on helppo vetää. Vaikein osa on jättää se niin, ettei siihen tarvitse koskea kahteenkymmeneen vuoteen.",
    quoteAuthor: "Reino Mäkelä, perustaja",
    sinceLabel: "Vuodesta",
    stats: [
      { value: "45+", label: "vuotta Oulun putkissa" },
      { value: "1 200+", label: "tehtyä kohdetta" },
      { value: "24/7", label: "päivystys, myös pakkasella" },
    ],
  },
  whyUs: {
    eyebrow: "Miksi me",
    title: "Mestarin merkki ei ole tarra ikkunassa.",
    subtitle: "Se on se, mitä jää seinän sisään näkymättömiin.",
    items: [
      {
        title: "Sertifioidut asentajat",
        description:
          "Asentajilla on alan pätevyydet ja KVV-sertifioinnit. Liitos tehdään määräysten mukaan ja viimeistellään kuin se jäisi näkyviin — vaikka se ei jää.",
      },
      {
        title: "KVV-työnjohto talon puolesta",
        description:
          "Vastaava työnjohtaja hoitaa luvat, tarkastukset ja dokumentoinnin. Sinä saat valmiin kohteen ja kansion papereita — et byrokratiaa syliisi.",
      },
      {
        title: "Takuu, jonka takana seisotaan",
        description:
          "Tiiviys ja paine tarkastetaan ennen luovutusta, ja työllä on takuu. Jos jokin reistailee, tulemme paikalle — emme selittele.",
      },
    ],
  },
  process: {
    eyebrow: "Näin se etenee",
    title: "Selkeä reitti — ilman yllätyslaskuja.",
    subtitle:
      "Tiedät joka vaiheessa, mitä tehdään, milloin ja mitä se maksaa.",
    steps: [
      {
        title: "Yhteydenotto",
        description:
          "Soita tai jätä viesti. Kysymme muutaman tarkentavan kysymyksen ja sovimme käynnistä — usein jo samalle viikolle.",
      },
      {
        title: "Kartoitus ja tarjous",
        description:
          "Tulemme paikalle, katsomme tilanteen omin silmin ja annamme selkeän, maksuttoman tarjouksen. Ei pyöreitä lukuja.",
      },
      {
        title: "Työn toteutus",
        description:
          "Teemme työn sovitussa aikataulussa, suojaamme pinnat ja siivoamme jäljet. KVV-työnjohto valvoo, että kaikki menee oikein.",
      },
      {
        title: "Tarkastus ja takuu",
        description:
          "Painekoe, dokumentointi ja luovutus. Saat paperit, takuun ja numeron, johon soittaa — myös vuoden päästä.",
      },
    ],
  },
  trust: {
    eyebrow: "Luvat & vakuutukset",
    title: "Mitatusti luotettava.",
    subtitle:
      "Luvat, vakuutukset ja pätevyydet ovat kunnossa ja tarkastettavissa — eivät pelkkä lupaus sivun alalaidassa.",
    demoNote: "Demo-tiedot — korvaa asiakkaan oikeilla, todennetuilla tiedoilla.",
    gauge: {
      label: "Asiakkaiden suositteluaste",
      value: 96,
      unit: "%",
      caption: "Demo-luku — korvaa oikealla mittarilla",
    },
    items: [
      { label: "Y-tunnus", value: "1234567-8" },
      { label: "Vastuuvakuutus", value: "Voimassa" },
      { label: "Märkätilasertifikaatti", value: "VTT-sertifioitu" },
      { label: "KVV-pätevyys", value: "Hyväksytty työnjohto" },
    ],
  },
  testimonials: {
    eyebrow: "Asiakkaat",
    title: "Oululaiset eivät kehu turhasta.",
    subtitle: "Palautetta tyytyväisiltä asiakkailta Oulun seudulta.",
    items: [
      {
        name: "Matti Niskanen, Tuira",
        text: "Vesivahinko keittiössä hoitui samana päivänä. Vuoto paikannettiin nopeasti ja korjaus tehtiin siististi. Ammattimaista alusta loppuun.",
      },
      {
        name: "Päivi Heikkilä, Kempele",
        text: "Taloyhtiömme linjasaneeraus eteni aikataulussa ja asukkaita tiedotettiin joka viikko. Työnjohto hoiti kaiken paperityön puolestamme.",
      },
      {
        name: "Jari Tervo, Kaukovainio",
        text: "Vaihdoimme öljylämmityksen ilma-vesilämpöpumppuun. Asennus oli siisti ja lämpö jakautuu nyt tasaisesti joka huoneeseen. Suosittelen lämpimästi.",
      },
    ],
  },
  band: {
    kicker: "Tuiran verstaalta · 1979 →",
    title: "Sama porukka, samat kädet — keikalla kuin keikalla.",
  },
  contactCta: {
    title: "Vuotaako, tukkiiko vai remontoidaanko?",
    subtitle:
      "Soita suoraan tai jätä viesti — vastaamme yleensä samana päivänä, päivystykseen heti.",
    button: "Pyydä tarjous",
  },
  contact: {
    eyebrow: "Yhteystiedot",
    title: "Otetaan yhteyttä.",
    subtitle:
      "Jätä viesti lomakkeella tai soita suoraan — kerro lyhyesti, mistä on kyse, niin autamme mielellämme.",
    phoneLabel: "Puhelin",
    emailLabel: "Sähköposti",
    areaLabel: "Toiminta-alue",
    areaValue: "Oulu ja lähikunnat",
  },
  form: {
    name: "Nimi",
    namePlaceholder: "Etunimi Sukunimi",
    phone: "Puhelin",
    phonePlaceholder: "040 123 4567",
    email: "Sähköposti",
    emailPlaceholder: "nimi@esimerkki.fi",
    message: "Viesti",
    messagePlaceholder: "Kerro lyhyesti: mikä vuotaa, tukkii tai pitäisi uusia…",
    submit: "Lähetä viesti",
    sentTitle: "Kiitos — viesti perillä!",
    sentText: "Viestisi on vastaanotettu (demo). Olemme sinuun yhteydessä pian.",
  },
  footer: {
    tagline: "Putkimestareita Oulusta vuodesta 1979.",
    pages: "Sivut",
    contact: "Yhteystiedot",
    businessId: "Y-tunnus",
    rights: "Kaikki oikeudet pidätetään.",
  },
};

// Englanninkielinen versio — sama rakenne kuin fi.
const en = {
  nav: {
    links: [
      { label: "Services", href: "/palvelut" },
      { label: "Our story", href: "/#meista" },
      { label: "Contact", href: "/yhteystiedot" },
    ],
    cta: "Request a quote",
    langLabel: "Switch language to Finnish",
  },
  hero: {
    kicker: "Oulu · plumbing & HVAC · est. 1979",
    title: "We keep the water where it belongs.",
    subtitle:
      "Two generations of plumbing masters from Oulu. Domestic water, heating, drainage and pipe renovations — built to outlast a northern winter, and the one after it.",
    ctaPrimary: "Request a free quote",
    ctaSecondary: "See our services",
    est: "Founded in Tuira, 1979",
    scrollHint: "Scroll — let the pressure rise",
    imageAlt:
      "Copper domestic water pipes and brass fittings on a plumber's workbench",
  },
  services: {
    eyebrow: "What we do",
    title: "From the riser to the tap, cellar to roof",
    subtitle:
      "The whole of a building's water and heating in one crew's hands — so responsibility never falls through the gap between contractors.",
  },
  servicesPage: {
    eyebrow: "Services",
    title: "What you get when you call us",
    subtitle:
      "From the base drain to the top-floor tap. Read more below — and if you don't see your problem, ask: there's rarely a plumbing job we haven't done before.",
    ctaTitle: "Didn't find what you were looking for?",
    ctaText:
      "Tell us briefly what's leaking, clogged or due for renewal. We'll work out what's worth doing — and give you a free quote.",
    ctaButton: "Request a quote",
  },
  heritage: {
    eyebrow: "Our story",
    title: "One van, one pipe threader, 1979.",
    lead: "Reino Mäkelä founded Oulun Putkimestarit in a block in Tuira, back when the city's concrete suburbs were still fresh and their pipes still new.",
    paragraphs: [
      "We've seen the concrete blocks of Kaukovainio and Höyhtyä twice over: first when the pipes went in, now as they're renewed. We know Oulu's building stock like our own pockets — we know what's behind the wall before we open it.",
      "We're on call even when the Oulujoki river is frozen and it's thirty below — because that's exactly when the phone rings most. A leak doesn't watch the clock, and neither do we.",
    ],
    quote:
      "Running a pipe is the easy part. The hard part is leaving it so no one has to touch it for twenty years.",
    quoteAuthor: "Reino Mäkelä, founder",
    sinceLabel: "Since",
    stats: [
      { value: "45+", label: "years in Oulu's pipes" },
      { value: "1,200+", label: "projects completed" },
      { value: "24/7", label: "call-out, even in the frost" },
    ],
  },
  whyUs: {
    eyebrow: "Why us",
    title: "A master's mark isn't a sticker in the window.",
    subtitle: "It's what's left inside the wall, out of sight.",
    items: [
      {
        title: "Certified installers",
        description:
          "Our installers hold industry qualifications and KVV certifications. Every joint is made to regulation and finished as if it'll stay visible — even though it won't.",
      },
      {
        title: "KVV supervision, handled for you",
        description:
          "A responsible site supervisor takes care of permits, inspections and documentation. You get a finished job and a folder of papers — not the bureaucracy in your lap.",
      },
      {
        title: "A guarantee we stand behind",
        description:
          "Tightness and pressure are checked before handover, and the work is guaranteed. If something plays up, we come back — we don't make excuses.",
      },
    ],
  },
  process: {
    eyebrow: "How it works",
    title: "A clear route — with no surprise invoices.",
    subtitle: "You'll know what's being done, when, and what it costs, at every stage.",
    steps: [
      {
        title: "Get in touch",
        description:
          "Call or leave a message. We ask a few clarifying questions and arrange a visit — often within the same week.",
      },
      {
        title: "Survey & quote",
        description:
          "We come over, look at it with our own eyes and give you a clear, free quote. No round numbers.",
      },
      {
        title: "The work",
        description:
          "We do the job on schedule, protect surfaces and clean up after ourselves. KVV supervision makes sure it's all done right.",
      },
      {
        title: "Inspection & guarantee",
        description:
          "Pressure test, documentation and handover. You get the papers, the guarantee and a number to call — a year from now, too.",
      },
    ],
  },
  trust: {
    eyebrow: "Permits & insurance",
    title: "Reliable, by the gauge.",
    subtitle:
      "Permits, insurance and qualifications are in order and verifiable — not just a promise at the bottom of the page.",
    demoNote: "Demo data — replace with the client's real, verified details.",
    gauge: {
      label: "Customers who'd recommend us",
      value: 96,
      unit: "%",
      caption: "Demo figure — replace with a real metric",
    },
    items: [
      { label: "Business ID", value: "1234567-8" },
      { label: "Liability insurance", value: "In force" },
      { label: "Wet-room certification", value: "VTT-certified" },
      { label: "KVV qualification", value: "Approved site management" },
    ],
  },
  testimonials: {
    eyebrow: "Customers",
    title: "People up here don't praise for nothing.",
    subtitle: "Feedback from satisfied customers across the Oulu region.",
    items: [
      {
        name: "Matti Niskanen, Tuira",
        text: "A kitchen water leak was sorted the same day. The leak was found fast and the repair was tidy. Professional from start to finish.",
      },
      {
        name: "Päivi Heikkilä, Kempele",
        text: "Our housing company's stack renovation stayed on schedule and residents were updated every week. The supervisor handled all the paperwork for us.",
      },
      {
        name: "Jari Tervo, Kaukovainio",
        text: "We switched from oil heating to an air-to-water heat pump. The installation was clean and the heat is now even in every room. Warmly recommended.",
      },
    ],
  },
  band: {
    kicker: "From the Tuira workshop · 1979 →",
    title: "Same crew, same hands — on every single job.",
  },
  contactCta: {
    title: "Leaking, clogged, or due a renovation?",
    subtitle:
      "Call us directly or leave a message — we usually reply the same day, and call-outs right away.",
    button: "Request a quote",
  },
  contact: {
    eyebrow: "Contact",
    title: "Let's talk.",
    subtitle:
      "Leave a message using the form or call directly — tell us briefly what's going on and we'll be glad to help.",
    phoneLabel: "Phone",
    emailLabel: "Email",
    areaLabel: "Service area",
    areaValue: "Oulu and nearby municipalities",
  },
  form: {
    name: "Name",
    namePlaceholder: "First and last name",
    phone: "Phone",
    phonePlaceholder: "040 123 4567",
    email: "Email",
    emailPlaceholder: "name@example.com",
    message: "Message",
    messagePlaceholder: "Tell us briefly: what's leaking, clogged or due for renewal…",
    submit: "Send message",
    sentTitle: "Thanks — message received!",
    sentText:
      "Your message has been received (demo). We'll be in touch with you soon.",
  },
  footer: {
    tagline: "Plumbing masters from Oulu since 1979.",
    pages: "Pages",
    contact: "Contact",
    businessId: "Business ID",
    rights: "All rights reserved.",
  },
};

// fi:n muoto määrää sopimuksen; en tarkistetaan sitä vasten.
// (Ei `as const` — tyypit levitetään stringeiksi, jotta fi/en ovat
//  rakenteeltaan yhteensopivat ja TypeScript valvoo täydellisyyttä.)
export type Dict = typeof fi;

export const dictionary: Record<Lang, Dict> = {
  fi,
  en,
};
