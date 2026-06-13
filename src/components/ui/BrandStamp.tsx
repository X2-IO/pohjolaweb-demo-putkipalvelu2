/*
 * ============================================================
 *  BRÄNDILEIMA — toistuva messinkinen sinetti ("EST. 1979 · OULU")
 * ============================================================
 *  Anti-AI-yksityiskohta: vanhanaikainen kaiverrettu sinetti
 *  putkihaarukka-krestillä. Esiintyy toistuvana brändimerkkinä
 *  (hero, footer, yhteystiedot). Puhdas SVG, skaalautuu terävänä.
 *
 *  Perustaja & vuosi tulevat propseina, oletukset alla.
 *  Koristeellinen → aria-hidden; ruudunlukija saa tekstin
 *  ympäröivästä sisällöstä.
 */
interface BrandStampProps {
  /** Halkaisija px (oletus 132) */
  size?: number;
  className?: string;
  /** Ylempi kaariteksti */
  topText?: string;
  /** Alempi kaariteksti */
  bottomText?: string;
}

export default function BrandStamp({
  size = 132,
  className = "",
  topText = "OULUN · PUTKIMESTARIT",
  bottomText = "EST · 1979 · OULU",
}: BrandStampProps) {
  return (
    <svg
      viewBox="0 0 200 200"
      width={size}
      height={size}
      className={className}
      role="img"
      aria-hidden="true"
      style={{ color: "var(--color-brass)" }}
    >
      <defs>
        <path
          id="stamp-top"
          d="M 100,100 m -74,0 a 74,74 0 1,1 148,0"
          fill="none"
        />
        <path
          id="stamp-bottom"
          d="M 100,100 m -64,0 a 64,64 0 1,0 128,0"
          fill="none"
        />
      </defs>

      {/* Kaksoisrengas */}
      <circle
        cx="100"
        cy="100"
        r="92"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        opacity="0.9"
      />
      <circle
        cx="100"
        cy="100"
        r="80"
        fill="none"
        stroke="currentColor"
        strokeWidth="1"
        opacity="0.55"
      />

      {/* Kaaritekstit */}
      <text
        fill="currentColor"
        style={{
          fontFamily: "var(--font-mono)",
          fontSize: "13px",
          letterSpacing: "3px",
        }}
      >
        <textPath href="#stamp-top" startOffset="50%" textAnchor="middle">
          {topText}
        </textPath>
      </text>
      <text
        fill="currentColor"
        style={{
          fontFamily: "var(--font-mono)",
          fontSize: "12px",
          letterSpacing: "4px",
        }}
      >
        <textPath href="#stamp-bottom" startOffset="50%" textAnchor="middle">
          {bottomText}
        </textPath>
      </text>

      {/* Reunan pikkupisteet (kaiverruksen tuntu) */}
      <g fill="currentColor" opacity="0.7">
        {Array.from({ length: 36 }).map((_, i) => {
          const a = (i / 36) * Math.PI * 2;
          const x = 100 + Math.cos(a) * 86;
          const y = 100 + Math.sin(a) * 86;
          return <circle key={i} cx={x} cy={y} r="0.9" />;
        })}
      </g>

      {/* Keskuskresti: ristikkäiset jakoavain + putki */}
      <g
        stroke="currentColor"
        strokeWidth="3.5"
        strokeLinecap="round"
        fill="none"
        opacity="0.95"
      >
        {/* Putki vasen-ylä → oikea-ala */}
        <line x1="74" y1="74" x2="126" y2="126" />
        <circle cx="74" cy="74" r="7" strokeWidth="3" />
        <circle cx="126" cy="126" r="7" strokeWidth="3" />
        {/* Jakoavain oikea-ylä → vasen-ala */}
        <line x1="126" y1="74" x2="82" y2="118" />
        <path
          d="M 126,74 m -4,-8 a 9,9 0 1,0 12,8 l -5,-2 -3,4 -4,-2 z"
          strokeWidth="2.4"
        />
      </g>

      {/* Keskinasta */}
      <circle cx="100" cy="100" r="3" fill="currentColor" />
    </svg>
  );
}
