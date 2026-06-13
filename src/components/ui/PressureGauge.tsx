"use client";

import { useRef } from "react";
import { gsap, useGSAP } from "@/lib/gsap";

/*
 * ============================================================
 *  PAINEMITTARI — neula heilahtaa arvoonsa scrollissa
 * ============================================================
 *  Puolikaarimittari (0–100). Kun mittari tulee näkyviin, neula
 *  heilahtaa nollasta arvoon (back.out → mekaaninen ylitys ja
 *  asettuminen) ja lukema laskee ylös samaa tahtia. Vain rotaatio.
 *  matchMedia + prefers-reduced-motion: arvo näytetään heti.
 */
interface PressureGaugeProps {
  value: number; // 0–100
  unit?: string;
  label?: string;
  className?: string;
}

// Kaaren pyyhkäisy: -90° (vasen, 0 %) → +90° (oikea, 100 %)
const angleFor = (v: number) => -90 + (Math.max(0, Math.min(100, v)) / 100) * 180;

export default function PressureGauge({
  value,
  unit = "",
  label,
  className = "",
}: PressureGaugeProps) {
  const root = useRef<HTMLDivElement>(null);
  const needle = useRef<SVGGElement>(null);
  const number = useRef<SVGTextElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      const target = angleFor(value);

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.set(needle.current, { rotate: -90, transformOrigin: "110px 118px" });
        const counter = { v: 0 };

        gsap
          .timeline({
            scrollTrigger: { trigger: root.current, start: "top 80%", once: true },
          })
          .to(needle.current, {
            rotate: target,
            duration: 1.4,
            ease: "back.out(1.4)",
          })
          .to(
            counter,
            {
              v: value,
              duration: 1.4,
              ease: "power2.out",
              onUpdate: () => {
                if (number.current)
                  number.current.textContent = `${Math.round(counter.v)}${unit}`;
              },
            },
            0,
          );
      });

      mm.add("(prefers-reduced-motion: reduce)", () => {
        gsap.set(needle.current, {
          rotate: target,
          transformOrigin: "110px 118px",
        });
        if (number.current) number.current.textContent = `${value}${unit}`;
      });
    },
    { scope: root },
  );

  // Mitta-aste ticks (11 kpl puolikaarella)
  const ticks = Array.from({ length: 11 }).map((_, i) => {
    const a = (-90 + (i / 10) * 180) * (Math.PI / 180);
    const r1 = 78;
    const r2 = i % 5 === 0 ? 64 : 70;
    const cx = 110;
    const cy = 118;
    return {
      x1: cx + Math.sin(a) * r1,
      y1: cy - Math.cos(a) * r1,
      x2: cx + Math.sin(a) * r2,
      y2: cy - Math.cos(a) * r2,
      major: i % 5 === 0,
    };
  });

  return (
    <div ref={root} className={className}>
      <svg viewBox="0 0 220 150" className="w-full" role="img" aria-label={`${label ?? ""} ${value}${unit}`}>
        {/* Taustakaari */}
        <path
          d="M 24 118 A 86 86 0 0 1 196 118"
          fill="none"
          stroke="var(--color-border)"
          strokeWidth="10"
          strokeLinecap="round"
        />
        {/* Kuparinen arvo-osuus (staattinen koristekaari) */}
        <path
          d="M 24 118 A 86 86 0 0 1 196 118"
          fill="none"
          stroke="var(--color-copper)"
          strokeWidth="3"
          strokeLinecap="round"
          opacity="0.5"
        />

        {/* Ticks */}
        {ticks.map((tk, i) => (
          <line
            key={i}
            x1={tk.x1}
            y1={tk.y1}
            x2={tk.x2}
            y2={tk.y2}
            stroke={tk.major ? "var(--color-brass)" : "var(--color-muted)"}
            strokeWidth={tk.major ? 2.4 : 1.2}
          />
        ))}

        {/* Neula */}
        <g ref={needle}>
          <line
            x1="110"
            y1="118"
            x2="110"
            y2="46"
            stroke="var(--color-copper-light)"
            strokeWidth="3.5"
            strokeLinecap="round"
          />
          <circle cx="110" cy="42" r="3" fill="var(--color-copper-light)" />
        </g>

        {/* Keskinapa */}
        <circle cx="110" cy="118" r="9" fill="var(--color-elevated)" stroke="var(--color-copper)" strokeWidth="2.5" />
        <circle cx="110" cy="118" r="3" fill="var(--color-copper)" />

        {/* Lukema */}
        <text
          ref={number}
          x="110"
          y="142"
          textAnchor="middle"
          className="font-display"
          fill="var(--color-text)"
          style={{ fontSize: "26px", fontWeight: 700 }}
        >
          0{unit}
        </text>
      </svg>
      {label && (
        <p className="tech-label mt-1 text-center text-muted">{label}</p>
      )}
    </div>
  );
}
