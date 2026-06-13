"use client";

import { useEffect, type ReactNode } from "react";
import Lenis from "lenis";
import { gsap, ScrollTrigger } from "@/lib/gsap";

/*
 * ============================================================
 *  LENIS — PEHMEÄ VIERITYS, SYNKASSA GSAP/SCROLLTRIGGERIN KANSSA
 * ============================================================
 *  Lenis ajaa vierityksen GSAP:n tickeristä, jotta scrub- ja
 *  scroll-into-view -animaatiot pysyvät tahdissa. Jos käyttäjä
 *  on pyytänyt vähemmän liikettä (prefers-reduced-motion),
 *  Lenisiä EI käynnistetä — selain käyttää natiivia vieritystä.
 */
export default function LenisProvider({ children }: { children: ReactNode }) {
  useEffect(() => {
    const reduce = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    if (reduce) return;

    const lenis = new Lenis({
      duration: 1.1,
      // hidas, mekaaninen vaimennus — kuin painava venttiili
      easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    });

    // Pidä ScrollTrigger ajan tasalla Lenisin vierittäessä.
    lenis.on("scroll", ScrollTrigger.update);

    const onTick = (time: number) => {
      lenis.raf(time * 1000); // GSAP-ticker antaa sekunteja → Lenis odottaa ms
    };
    gsap.ticker.add(onTick);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(onTick);
      lenis.destroy();
    };
  }, []);

  return <>{children}</>;
}
