"use client";

import type { LucideIcon } from "lucide-react";
import ValveWheel from "@/components/ui/ValveWheel";

/*
 * Palvelukortti: palveluikoni + venttiilin käsipyörä, joka PYÖRII
 * hoverissa (ValveWheel). Kupariviiva nousee alareunaan hoverissa.
 * Paperinvärinen reuna pimenee — mekaaninen, ei pelkkä skaalaus.
 */
interface ServiceCardProps {
  icon: LucideIcon;
  title: string;
  description: string;
}

export default function ServiceCard({
  icon: Icon,
  title,
  description,
}: ServiceCardProps) {
  return (
    <article className="group relative flex h-full flex-col overflow-hidden rounded-lg border border-border bg-surface p-7 transition-colors hover:border-copper/60">
      <div className="mb-6 flex items-start justify-between">
        <span className="inline-flex h-12 w-12 items-center justify-center rounded-md bg-copper-soft text-copper-light">
          <Icon size={24} aria-hidden />
        </span>
        {/* Venttiili — kääntyy hoverissa */}
        <ValveWheel className="h-10 w-10 text-copper/70" />
      </div>

      <h3 className="font-display text-xl font-semibold text-text">{title}</h3>
      <p className="mt-3 leading-relaxed text-muted">{description}</p>

      {/* Kupariviiva nousee alareunaan hoverissa */}
      <span
        className="absolute bottom-0 left-0 h-[3px] w-full origin-left scale-x-0 bg-copper-sheen transition-transform duration-500 ease-out group-hover:scale-x-100"
        aria-hidden
      />
    </article>
  );
}
