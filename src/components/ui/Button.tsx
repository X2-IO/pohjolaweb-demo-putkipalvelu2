"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import type { ReactNode } from "react";

/*
 * Yhtenäinen painike. Hillitty hover-skaalaus (framer-motion).
 * - variant "primary"  -> kuparipinta, mustanruskea teksti
 * - variant "secondary"-> kuparinen ääriviiva tummalla
 * Toimii sekä linkkinä (href) että painikkeena (onClick/type).
 */
type Variant = "primary" | "secondary";

const base =
  "inline-flex items-center justify-center gap-2 rounded-md px-6 py-3 text-base font-semibold tracking-wide transition-colors select-none";

const styles: Record<Variant, string> = {
  // Kuparinen metallinhohto + tumma teksti (korkea kontrasti)
  primary:
    "bg-copper-sheen text-ink shadow-[0_1px_0_rgba(255,255,255,0.25)_inset,0_8px_24px_-12px_rgba(184,115,51,0.7)] hover:brightness-110",
  secondary:
    "border border-copper/60 text-copper-light hover:bg-copper-soft hover:border-copper",
};

const hover = { scale: 1.03 };
const tap = { scale: 0.98 };
const transition = { type: "spring" as const, stiffness: 400, damping: 25 };

interface CommonProps {
  children: ReactNode;
  variant?: Variant;
  className?: string;
}

type ButtonAsLink = CommonProps & {
  href: string;
  onClick?: never;
  type?: never;
};

type ButtonAsButton = CommonProps & {
  href?: never;
  onClick?: () => void;
  type?: "button" | "submit";
};

export default function Button({
  children,
  variant = "primary",
  className = "",
  ...rest
}: ButtonAsLink | ButtonAsButton) {
  const classes = `${base} ${styles[variant]} ${className}`;

  if ("href" in rest && rest.href) {
    return (
      <motion.div
        className="inline-block"
        whileHover={hover}
        whileTap={tap}
        transition={transition}
      >
        <Link href={rest.href} className={classes}>
          {children}
        </Link>
      </motion.div>
    );
  }

  return (
    <motion.button
      type={rest.type ?? "button"}
      onClick={rest.onClick}
      className={classes}
      whileHover={hover}
      whileTap={tap}
      transition={transition}
    >
      {children}
    </motion.button>
  );
}
