"use client";

import { useRef, type ReactNode, type ElementType } from "react";
import { gsap, ScrollTrigger, useGSAP } from "@/lib/gsap";

/*
 * ============================================================
 *  REVEAL — MEKAANINEN SISÄÄNTULO (korvaa geneerisen fade-inin)
 * ============================================================
 *  Elementti "loksahtaa" paikalleen alhaalta jämäkällä easella
 *  (power3.out) — kuin osa painuisi liitokseensa, ei pehmeä häivytys.
 *  Vain transform + opacity (suorituskyky). Scoped useGSAP:lla,
 *  kääritty matchMediaan ja kunnioittaa prefers-reduced-motionia.
 */
interface RevealProps {
  children: ReactNode;
  className?: string;
  /** Viive sekunteina (porrastukseen) */
  delay?: number;
  /** Nousumatka px (oletus 28) */
  y?: number;
  as?: ElementType;
}

export default function Reveal({
  children,
  className,
  delay = 0,
  y = 28,
  as: Tag = "div",
}: RevealProps) {
  const ref = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const el = ref.current;
      if (!el) return;

      const mm = gsap.matchMedia();

      // Liike sallittu: jämäkkä sisääntulo scrolliin sidottuna.
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.from(el, {
          opacity: 0,
          y,
          duration: 0.7,
          delay,
          ease: "power3.out",
          scrollTrigger: {
            trigger: el,
            start: "top 86%",
            once: true,
          },
        });
      });

      // Vähemmän liikettä: ei animaatiota, sisältö heti näkyvissä.
      mm.add("(prefers-reduced-motion: reduce)", () => {
        gsap.set(el, { opacity: 1, y: 0 });
      });

      return () => mm.revert();
    },
    { scope: ref },
  );

  return (
    <Tag ref={ref} className={className}>
      {children}
    </Tag>
  );
}
