import Reveal from "@/components/motion/Reveal";

/*
 * Osion otsikko: tekninen mono-korostus + kuparinen viiva, iso
 * slab-otsikko ja valinnainen alaotsikko. Vasen tasaus oletuksena
 * (rikkoo keskitetyn AI-symmetrian); keskitys valittavissa.
 */
interface SectionHeadingProps {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  align?: "center" | "left";
}

export default function SectionHeading({
  eyebrow,
  title,
  subtitle,
  align = "left",
}: SectionHeadingProps) {
  const centered = align === "center";

  return (
    <Reveal className={`max-w-2xl ${centered ? "mx-auto text-center" : ""}`}>
      {eyebrow && (
        <p
          className={`tech-label mb-4 flex items-center gap-3 text-copper-light ${
            centered ? "justify-center" : ""
          }`}
        >
          <span className="h-px w-8 bg-copper" aria-hidden />
          {eyebrow}
        </p>
      )}
      <h2 className="font-display text-4xl font-bold leading-[1.05] text-text sm:text-5xl">
        {title}
      </h2>
      {subtitle && (
        <p className="mt-5 text-lg leading-relaxed text-muted">{subtitle}</p>
      )}
    </Reveal>
  );
}
