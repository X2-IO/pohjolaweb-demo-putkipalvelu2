"use client";

/*
 * ============================================================
 *  GSAP — KESKITETTY REKISTERÖINTI
 * ============================================================
 *  Rekisteröi pluginit kerran (vain selaimessa) ja tarjoaa
 *  yhden tuontipisteen kaikille animaatiokomponenteille:
 *    import { gsap, ScrollTrigger, SplitText, useGSAP } from "@/lib/gsap";
 *
 *  ScrollTrigger ja SplitText tulevat gsap-paketin sisältä.
 */
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import { useGSAP } from "@gsap/react";

// Rekisteröinti vain client-puolella (ei SSR:ssä).
if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger, SplitText, useGSAP);
}

export { gsap, ScrollTrigger, SplitText, useGSAP };
