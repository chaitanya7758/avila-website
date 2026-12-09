"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "motion/react";

// The Avila mark in two layers, cut from the official logo: the red sunburst and the blue plane.
// On load the sun rises and fans its rays open while the plane climbs into place.
// On hover (CSS, .logo-anim:hover) the rays turn slowly and the plane lifts.
export default function AnimatedLogo({ size = 76, delay = 0.1 }: { size?: number; delay?: number }) {
  const reduce = useReducedMotion();
  const ease = [0.22, 1, 0.36, 1] as const;
  const h = Math.round(size * (575 / 800));

  return (
    <span className="logo-anim" style={{ width: size, height: h }} aria-hidden="true">
      <motion.span
        className="logo-rays"
        initial={reduce ? false : { scale: 0.2, rotate: -40, opacity: 0 }}
        animate={{ scale: 1, rotate: 0, opacity: 1 }}
        transition={{ duration: 1.4, ease, delay }}
      >
        <Image src="/brand/mark-rays.webp" alt="" fill sizes={`${size * 2}px`} priority />
      </motion.span>
      <motion.span
        className="logo-plane"
        initial={reduce ? false : { y: "45%", opacity: 0, scale: 0.85 }}
        animate={{ y: "0%", opacity: 1, scale: 1 }}
        transition={{ duration: 1.1, ease, delay: delay + 0.45 }}
      >
        <Image src="/brand/mark-plane.webp" alt="" fill sizes={`${size * 2}px`} priority />
      </motion.span>
    </span>
  );
}
